import type { Metadata } from "next";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Webマーケティング",
  description:
    "Webサイト制作からSEO・AIO対策、AI相談ページ導入、質問ログ分析まで。Webを成長し続ける営業資産へ進化させます。",
  openGraph: {
    title: "Webマーケティング | Ekusid",
    description: "Webサイト制作からSEO・AIO対策、AI相談ページ導入、質問ログ分析まで。Webを成長し続ける営業資産へ進化させます。",
    url: "https://ekusid.co.jp/services/web-marketing",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "株式会社Ekusid" }],
  },
};

const pains = [
  "Webサイトを作ったが問い合わせが来ない",
  "GoogleのSEOだけでは限界を感じる",
  "AIで検索する人が増えてきた（AIO対策を知りたい）",
  "広告を出しても費用対効果が分からない",
  "Web担当者がおらず継続的な改善ができていない",
  "サイトがあるのに「見てもらえていない」と感じる",
];

const serviceItems = [
  {
    category: "Webサイト制作",
    items: ["コーポレートサイト制作", "サービスサイト制作", "LP制作", "サイトリニューアル"],
  },
  {
    category: "SEO・AIO対策",
    items: ["SEO対策", "AIO（AI Optimization）対策", "コンテンツ設計", "アクセス解析"],
  },
  {
    category: "AI相談ページ（cross連携）",
    items: ["AI相談ページ導入支援", "質問ログ分析", "FAQ改善", "CV改善"],
  },
  {
    category: "Web改善",
    items: ["UI/UX改善", "LPO・CRO", "CTA改善", "Web改善コンサルティング"],
  },
];

const aiFeatures = [
  {
    title: "「読むサイト」から「相談できるサイト」へ",
    body: "訪問者がサービス内容、料金、導入条件についてAIへ質問できるようになります。",
  },
  {
    title: "質問ログで訪問者の疑問を可視化",
    body: "「何を理解できなかったのか」「どこで迷ったのか」を把握し、改善施策へ反映します。",
  },
  {
    title: "継続的なWeb改善サイクル",
    body: "FAQ・LP・CTA・AIOコンテンツ・CV改善を質問ログデータをもとに継続改善します。",
  },
];

const flowSteps = ["制作", "SEO/AIO", "AI相談ページ", "質問ログ分析", "改善"];

export default function WebMarketingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-navy text-white overflow-hidden relative min-h-[640px] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatedHeroImage src="/web-marketing-bg.webp" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        </div>
        <div className="container-base relative z-10 pb-4">
          <AnimatedSection>
            <SectionLabel>Web Marketing</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mt-2 max-w-2xl">
              Webサイトを、
              <br />
              成長する営業資産へ。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-white/80 text-lg leading-relaxed mt-6 max-w-xl">
              制作して終わりではありません。成果が出続ける仕組みを構築します。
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
              Webの課題、一緒に解決します。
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
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">成長するWebの仕組み</h2>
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
            <SectionLabel>AI × Web</SectionLabel>
            <h2 className="text-3xl font-bold text-white mt-2 mb-4">
              AI相談ページで、Webを進化させる。
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xl">
              crossと連携し、既存サイトへJavaScriptを設置するだけで
              企業サイト内に公式AI相談ページを構築できます。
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
              Webを成長資産へ変えませんか？
            </h2>
            <p className="text-text-gray mb-8">
              まずはWebサイトの現状をお聞かせください。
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
