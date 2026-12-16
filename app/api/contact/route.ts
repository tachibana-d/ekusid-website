import { z } from "zod";
import { Resend } from "resend";

const contactSchema = z.object({
  name: z.string().min(1).max(50),
  company: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  type: z.enum(["codex-consulting", "marketing-support", "other"]),
  message: z.string().min(10).max(2000),
});

const typeLabels: Record<string, string> = {
  "codex-consulting": "Codex導入・活用コンサルティング",
  "marketing-support": "集客・マーケティング支援",
  "other": "その他",
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// ヘッダーインジェクション対策（件名に改行などの制御文字を含めない）
const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

const DEFAULT_FROM = "onboarding@resend.dev";
const DEFAULT_TO = "tachibana_d@ekusid.com";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { type } = parsed.data;
    const name = escapeHtml(parsed.data.name);
    const company = escapeHtml(parsed.data.company);
    const email = escapeHtml(parsed.data.email);
    const phone = parsed.data.phone ? escapeHtml(parsed.data.phone) : "";
    const message = escapeHtml(parsed.data.message);

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not set");
      return Response.json({ error: "Mail configuration error" }, { status: 500 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const fromAddress = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;
    const toAddress = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;

    const { data, error } = await resend.emails.send({
      from: `Ekusid お問い合わせ <${fromAddress}>`,
      to: [toAddress],
      replyTo: parsed.data.email,
      subject: singleLine(
        `【お問い合わせ】${typeLabels[type]} - ${parsed.data.company} ${parsed.data.name}様`
      ),
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f9fafb; border-radius: 8px;">
          <div style="background: #0F2747; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; font-size: 20px; margin: 0;">新しいお問い合わせが届きました</h1>
          </div>
          <div style="background: white; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 14px 0; color: #6b7280; font-size: 14px; width: 140px;">お名前</td>
                <td style="padding: 14px 0; color: #222; font-size: 14px; font-weight: bold;">${name} 様</td>
              </tr>
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 14px 0; color: #6b7280; font-size: 14px;">会社名</td>
                <td style="padding: 14px 0; color: #222; font-size: 14px;">${company}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 14px 0; color: #6b7280; font-size: 14px;">メールアドレス</td>
                <td style="padding: 14px 0; color: #222; font-size: 14px;"><a href="mailto:${email}" style="color: #12B886;">${email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 14px 0; color: #6b7280; font-size: 14px;">電話番号</td>
                <td style="padding: 14px 0; color: #222; font-size: 14px;">${phone || "未入力"}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e5e7eb;">
                <td style="padding: 14px 0; color: #6b7280; font-size: 14px;">お問い合わせ種別</td>
                <td style="padding: 14px 0; color: #222; font-size: 14px;">${typeLabels[type]}</td>
              </tr>
              <tr>
                <td style="padding: 14px 0; color: #6b7280; font-size: 14px; vertical-align: top;">お問い合わせ内容</td>
                <td style="padding: 14px 0; color: #222; font-size: 14px; white-space: pre-wrap; line-height: 1.7;">${message}</td>
              </tr>
            </table>
            <div style="margin-top: 32px; padding: 16px; background: #f0fdf9; border-radius: 6px; border-left: 3px solid #12B886;">
              <p style="margin: 0; color: #6b7280; font-size: 13px;">このメールに返信すると <strong>${email}</strong> に直接返信できます。</p>
            </div>
          </div>
        </div>
      `,
    });

    if (error || !data?.id) {
      // 詳細はサーバーログのみ。ブラウザには内部情報を返さない
      console.error("Resend send failed:", error?.name, error?.message);
      return Response.json({ error: "Failed to send email" }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
