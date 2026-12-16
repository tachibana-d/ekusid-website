import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

const sections = [
  {
    title: "1. 個人情報の収集について",
    body: "株式会社Ekusid（以下「当社」）は、お問い合わせフォームなどを通じて、お名前・会社名・メールアドレス・電話番号等の個人情報をご提供いただく場合があります。",
  },
  {
    title: "2. 個人情報の利用目的",
    body: "当社は、収集した個人情報を以下の目的で利用します。\n・お問い合わせへの回答・連絡\n・サービスのご提案・ご案内\n・サービス改善のための分析",
  },
  {
    title: "3. 第三者提供について",
    body: "当社は、法令に基づく場合を除き、お客様の同意なく個人情報を第三者に提供することはありません。",
  },
  {
    title: "4. 個人情報の管理",
    body: "当社は、個人情報の漏洩・紛失・改ざん等を防ぐため、適切な安全管理措置を講じます。",
  },
  {
    title: "5. Cookieについて",
    body: "当社のWebサイトでは、利便性向上・アクセス解析のためCookieを使用することがあります。ブラウザの設定によりCookieを無効にすることが可能ですが、一部機能が利用できない場合があります。",
  },
  {
    title: "6. アクセス解析ツールについて",
    body: "当社はGoogle Analytics 4（GA4）を使用してアクセス状況を分析しています。Google Analyticsはデータ収集のためCookieを使用しますが、氏名・メールアドレス・電話番号などの個人を特定する情報は収集・送信しません。収集したデータはGoogleのプライバシーポリシーに基づき管理されます。データ収集を希望されない場合は、ブラウザの設定でCookieを無効にするか、Googleアナリティクス オプトアウトアドオン（https://tools.google.com/dlpage/gaoptout）をご利用ください。",
  },
  {
    title: "7. 個人情報の開示・訂正・削除",
    body: "お客様ご自身の個人情報の開示・訂正・削除をご希望の場合は、下記お問い合わせ窓口までご連絡ください。合理的な期間内に対応いたします。",
  },
  {
    title: "8. プライバシーポリシーの変更",
    body: "当社は、必要に応じて本プライバシーポリシーを変更することがあります。変更後のポリシーは、当サイト上に掲載した時点より効力を生じます。",
  },
  {
    title: "9. お問い合わせ",
    body: "個人情報に関するお問い合わせは、以下の窓口までご連絡ください。\n\n株式会社Ekusid\n代表取締役：橘 大輔\nEmail：tachibana_d@ekusid.com",
  },
];

export default function PrivacyPage() {
  return (
    <section className="pt-40 pb-32 bg-white">
      <div className="container-base max-w-3xl">
        <h1 className="text-4xl font-bold text-navy mb-2">プライバシーポリシー</h1>
        <p className="text-text-gray text-sm mb-12">制定日：2026年7月　株式会社Ekusid</p>

        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-lg font-bold text-navy mb-3">{s.title}</h2>
              <p className="text-text-gray text-sm leading-[1.9] whitespace-pre-line">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
