import type { Metadata } from "next";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "SNS集客支援",
  description:
    "Instagram・TikTokと物件紹介動画、Meta広告を中心に、SNSから問い合わせ・来店につながる集客の仕組みを支援します。",
  openGraph: {
    title: "SNS集客支援 | Ekusid",
    description: "Instagram・TikTokと物件紹介動画、Meta広告を中心に、SNSから問い合わせ・来店につながる集客の仕組みを支援します。",
    url: "https://ekusid.com/services/web-marketing",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const pains = [
  "ポータルサイトの掲載費が上がり続けている",
  "紹介や飛び込み以外の集客を育てたい",
  "SNSを始めたいが、発信内容や運用の担当が決まらない",
  "物件の魅力を、写真と文章だけでは伝えきれない",
  "Web担当者がおらず継続的な改善ができていない",
  "問い合わせ後の追客や顧客対応まで整えられていない",
];

const serviceItems = [
  {
    category: "SNS運用支援",
    items: ["Instagram・TikTokの企画設計", "投稿の企画・編集・投稿代行", "物件紹介動画の制作", "反応の分析・改善提案"],
  },
  {
    category: "Meta広告",
    items: ["商圏エリア・属性に絞った配信設計", "Instagram・Facebook広告の運用", "広告クリエイティブの改善", "費用対効果の測定・報告"],
  },
  {
    category: "Webサイト・LINE導線",
    items: ["HP・LPの改善", "LINE公式アカウントへの導線", "問い合わせ導線の設計", "Googleマップ・口コミの整備支援"],
  },
  {
    category: "コンテンツ制作",
    items: ["発信テーマ・投稿カレンダー設計", "会社・スタッフ紹介コンテンツ", "お客様の声・事例コンテンツ", "素材の撮影・提供サポート"],
  },
];

const aiFeatures = [
  {
    title: "月次レポートで現状を共有",
    body: "投稿の反応・問い合わせ・広告成果を整理。施策の状況と改善すべき課題を分かりやすく報告します。",
  },
  {
    title: "改善提案から実行まで伴走",
    body: "サイト・記事・広告・SNSを横断して優先順位を決め、次月の施策と改善につなげます。",
  },
  {
    title: "集客と営業の現場をつなぐ",
    body: "問い合わせ獲得後の対応や顧客管理まで見据え、SNS施策と業務改善を一体で支援します。",
  },
];

const flowSteps = ["集客設計", "制作・発信", "広告・SNS", "問い合わせ", "追客・改善"];

export default function WebMarketingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-navy text-white overflow-hidden relative min-h-[640px] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatedHeroImage src="/service-sns-photo.webp" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        </div>
        <div className="container-base relative z-10 pb-4">
          <AnimatedSection>
            <SectionLabel>SNS Marketing</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mt-2 max-w-2xl">
              集客から契約まで、
              <br />
              導線をつなぐ。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-white/80 text-lg leading-relaxed mt-6 max-w-xl">
              Instagram・TikTokの発信と物件紹介動画、Meta広告を組み合わせ、問い合わせ後の顧客対応まで一気通貫で整えます。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Pain Points */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>こんなお悩みはありませんか？</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">
              集客の課題、一緒に解決します。
            </h2>
          </AnimatedSection>
          <AnimatedGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pains.map((pain) => (
              <AnimatedItem
                key={pain}
                className="bg-white rounded-card p-6 border border-border-base flex items-start gap-3"
              >
                <CheckCircle2 size={18} className="text-emerald shrink-0 mt-0.5" />
                <p className="text-navy text-sm font-medium leading-relaxed">{pain}</p>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section-padding bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Service Flow</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">集客から問い合わせ後までの導線</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="flex flex-wrap items-center justify-center gap-3 p-8 bg-bg-light rounded-card border border-border-base">
              {flowSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="bg-navy text-white text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap">
                    {step}
                  </span>
                  {i < flowSteps.length - 1 && (
                    <ArrowRight size={16} className="text-emerald shrink-0" />
                  )}
                </div>
              ))}
              <div className="flex items-center gap-2">
                <ArrowRight size={16} className="text-emerald/50" />
                <span className="text-emerald text-sm font-medium">（繰り返し）</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Service Items */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>提供サービス</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">サービス内容</h2>
          </AnimatedSection>
          <AnimatedGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {serviceItems.map((group, i) => (
              <AnimatedItem
                key={group.category}
                className="bg-white rounded-card p-8 border border-border-base"
              >
                <span className="text-emerald text-xs font-bold tracking-widest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-navy font-bold text-lg mt-3 mb-4">{group.category}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-text-gray text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* AI Feature Section */}
      <section className="section-padding bg-navy text-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Growth Support</SectionLabel>
            <h2 className="text-3xl font-bold text-white mt-2 mb-4">
              集客と顧客対応を、業務改善につなげる。
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xl">
              月次レポートと改善提案を通じ、集客施策だけでなく、増えた問い合わせをどう処理し、追客し、契約につなげるかまで継続的に支援します。
            </p>
          </AnimatedSection>
          <AnimatedGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiFeatures.map((f, i) => (
              <AnimatedItem
                key={f.title}
                className="border border-white/10 rounded-card p-7 hover:border-emerald transition-colors duration-300"
              >
                <span className="text-emerald text-xs font-bold tracking-widest mb-4 block">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-white font-bold text-base mb-3 leading-snug">{f.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{f.body}</p>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container-base">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
              集客から契約まで、仕組みを整えませんか？
            </h2>
            <p className="text-text-gray mb-8">
              まずは不動産業務と集客の現状をお聞かせください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 group"
            >
              無料相談はこちら
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
