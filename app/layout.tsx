import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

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
  metadataBase: new URL("https://ekusid.co.jp"),
  title: {
    default: "株式会社Ekusid | 不動産×DX×Webマーケティング",
    template: "%s | Ekusid",
  },
  description:
    "Ekusidは、不動産業界の知見とIT技術を融合したDXコンサルティング・Webマーケティング会社です。業務改善からAI活用、Webサイト制作・SEO・AIO対策まで一貫して支援します。",
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
    url: "https://ekusid.co.jp",
    title: "株式会社Ekusid | 不動産×DX×Webマーケティング",
    description:
      "Ekusidは、不動産業界の知見とIT技術を融合したDXコンサルティング・Webマーケティング会社です。業務改善からAI活用、Webサイト制作・SEO・AIO対策まで一貫して支援します。",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "株式会社Ekusid | 不動産×DX×Webマーケティング",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "株式会社Ekusid | 不動産×DX×Webマーケティング",
    description:
      "Ekusidは、不動産業界の知見とIT技術を融合したDXコンサルティング・Webマーケティング会社です。",
    images: ["/opengraph-image"],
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
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
