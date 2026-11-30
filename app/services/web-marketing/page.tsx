import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionLabel, { SectionHead } from "@/components/ui/SectionLabel";
import PageHero, { GhostText } from "@/components/ui/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import { ClipReveal, Parallax, Reveal, SlideReveal } from "@/components/ui/Motion";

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
      <PageHero
        label="SNS Marketing"
        ghost="Marketing"
        image="/service-sns-photo.webp"
        title={["集客から契約まで、", "導線をつなぐ。"]}
        lead="Instagram・TikTokの発信と物件紹介動画、Meta広告を組み合わせ、問い合わせ後の顧客対応まで一気通貫で整えます。"
      />

      {/* Pain Points */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <Reveal>
            <SectionLabel>こんなお悩みはありませんか？</SectionLabel>
            <h2 className="mb-10 mt-2 text-3xl font-bold text-navy">
              集客の課題、一緒に解決します。
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="grid grid-cols-1 content-center gap-4 sm:grid-cols-2 lg:col-span-3">
              {pains.map((pain, i) => (
                <Reveal key={pain} delay={(i % 2) * 0.08} className="h-full">
                  <div className="flex h-full items-start gap-3 rounded-card border border-border-base bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald" />
                    <p className="text-sm font-medium leading-relaxed text-navy">{pain}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="lg:col-span-2">
              <div className="relative min-h-[240px] overflow-hidden rounded-card lg:h-full lg:min-h-[430px]">
                <Parallax amount={24} className="absolute inset-0">
                  <div className="relative -mt-[4%] h-[115%] w-full">
                    <Image
                      src="/sns-pains-photo.webp"
                      alt="物件の室内をスマートフォンで撮影する不動産会社のスタッフ"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </Parallax>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Service Flow */}
      <section className="section-padding relative overflow-hidden bg-white">
        <GhostText word="Flow" className="right-0 top-4 lg:top-0" />
        <div className="container-base relative">
          <Reveal>
            <SectionLabel>Service Flow</SectionLabel>
            <h2 className="mb-10 mt-2 text-3xl font-bold text-navy">集客から問い合わせ後までの導線</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap items-center justify-center gap-3 rounded-card border border-border-base bg-bg-light p-8">
              {flowSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <span className="whitespace-nowrap rounded-full bg-navy px-4 py-2 text-sm font-medium text-white">
                    {step}
                  </span>
                  {i < flowSteps.length - 1 && (
                    <ArrowRight size={16} className="shrink-0 text-emerald" />
                  )}
                </div>
              ))}
              <div className="flex items-center gap-2">
                <ArrowRight size={16} className="text-emerald/50" />
                <span className="text-sm font-medium text-emerald">（繰り返し）</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Service Items */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <h2 className="sr-only">サービス内容</h2>
          <SlideReveal className="mb-10">
            <SectionHead en="Service" ja="サービス内容" />
          </SlideReveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {serviceItems.map((group, i) => (
              <Reveal key={group.category} delay={(i % 2) * 0.08} className="h-full">
                <div className="h-full rounded-card border border-border-base bg-white p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                  <span className="text-xs font-bold tracking-widest text-emerald">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-4 mt-3 text-lg font-bold text-navy">{group.category}</h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-text-gray">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photo band */}
      <div className="relative bg-bg-light">
        <ClipReveal className="relative h-[300px] overflow-hidden lg:h-[400px]">
          <Parallax amount={32} className="absolute inset-0">
            <div className="relative -mt-[4%] h-[115%] w-full">
              <Image
                src="/web-marketing-bg.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy/55 to-navy/15" />
          <div className="container-base relative flex h-full items-end pb-10 lg:items-center lg:pb-0">
            <p className="max-w-xl text-xl font-bold leading-relaxed text-white sm:text-2xl lg:text-3xl">
              ポータルだけに頼らない、
              <br />
              集客の入口を設計します。
            </p>
          </div>
        </ClipReveal>
      </div>

      {/* Growth Support */}
      <section className="section-padding relative overflow-hidden bg-navy text-white">
        <div className="container-base relative">
          <SlideReveal className="mb-8">
            <SectionHead en="Growth" ja="成長支援" dark />
          </SlideReveal>
          <Reveal>
            <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
              集客と顧客対応を、業務改善につなげる。
            </h2>
            <p className="mb-10 max-w-xl text-sm leading-[1.9] text-white/60">
              月次レポートと改善提案を通じ、集客施策だけでなく、増えた問い合わせをどう処理し、追客し、契約につなげるかまで継続的に支援します。
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {aiFeatures.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-card border border-white/10 p-7 transition-colors duration-300 hover:border-emerald">
                  <span className="mb-4 block text-xs font-bold tracking-widest text-emerald">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 text-base font-bold leading-snug text-white">{f.title}</h3>
                  <p className="text-sm leading-[1.9] text-white/60">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
