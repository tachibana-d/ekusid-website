import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1).max(50),
  company: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  type: z.enum(["dx-consulting", "web-marketing", "other"]),
  message: z.string().min(10).max(2000),
});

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

    // TODO: Send email via Resend
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({ ... })

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
