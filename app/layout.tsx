import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const noto = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ekusid.com"),
  title: {
    default: "株式会社Ekusid | 不動産会社向けCodex導入・活用コンサルティング",
    template: "%s | Ekusid",
  },
  description:
    "Ekusidは不動産会社の実務を理解し、Codex・AIを業務に組み込む導入・活用コンサルティング会社です。業務効率化と集客を導入から定着まで伴走します。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
    url: "https://ekusid.com",
    title: "株式会社Ekusid | 不動産会社向けCodex導入・活用コンサルティング",
    description:
      "Ekusidは不動産会社の実務を理解し、Codex・AIを業務に組み込む導入・活用コンサルティング会社です。業務効率化と集客を導入から定着まで伴走します。",
    images: [
      {
        url: "/ogp-ekusid-v2-1200x630.png",
        width: 1200,
        height: 630,
        alt: "株式会社Ekusid | 不動産会社向けCodex導入・活用コンサルティング",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "株式会社Ekusid | 不動産会社向けCodex導入・活用コンサルティング",
    description:
      "Ekusidは、不動産会社の業務にCodex・AIを組み込み、集客から契約までの改善を支援します。",
    images: ["/ogp-ekusid-v2-1200x630.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.variable} ${noto.variable} font-sans antialiased`}>
        <GoogleAnalytics />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
