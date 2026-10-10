import type { Metadata } from "next";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Codex導入・活用コンサルティング",
  description:
    "不動産会社の実務にCodex・AIを組み込み、業務効率化・コスト削減を導入から研修・運用定着まで伴走します。",
  openGraph: {
    title: "Codex導入・活用コンサルティング | Ekusid",
    description: "不動産会社の実務にCodex・AIを組み込み、業務効率化・コスト削減を導入から研修・運用定着まで伴走します。",
    url: "https://ekusid.com/services/dx-consulting",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const pains = [
  "問い合わせ返信や物件提案に時間がかかる",
  "募集図面・物件資料からの転記が多い",
  "初期費用概算や提案資料を毎回手作業で作っている",
  "業務が属人化し、担当者が休むと止まってしまう",
  "契約書類の下書きや情報整理に時間がかかる",
  "Codex・AIを導入したいが現場で使える形にできない",
];

const serviceItems = [
  {
    title: "業務フローの可視化・設計",
    body: "集客から問い合わせ、物件提案、申込、契約までの流れを整理し、Codex・AIを組み込む優先順位を設計します。",
  },
  {
    title: "定型業務の自動化・情報整理",
    body: "問い合わせ返信、物件情報の抽出、紹介文・提案資料・社内資料の作成など、日々の定型作業を現場に合わせて効率化します。",
  },
  {
    title: "契約書類の作成補助",
    body: "重要事項説明書や賃貸借契約書等は、情報整理・転記・下書き作成を補助します。内容の最終確認と判断は必ず人が行います。",
  },
  {
    title: "Codex研修・運用定着",
    body: "使い方を教えるだけでなく、各社の業務に合わせた活用方法を設計。社員研修、マニュアル整備、導入後の改善まで伴走します。",
  },
];

const steps = [
  { label: "現場ヒアリング・課題の言語化", desc: "不動産業務の流れを確認し、時間・コスト・属人化の要因を整理します。" },
  { label: "Codex活用設計・優先順位付け", desc: "効果と実現可能性を見ながら、最初に変える業務と運用方法を決めます。" },
  { label: "導入・研修・実装支援", desc: "現場で使える形に整え、社員研修と実運用を支援します。専門実装は提携先と連携します。" },
  { label: "運用定着・継続改善", desc: "利用状況と現場の声を確認し、業務に合う仕組みへ継続的に改善します。" },
];

const codexSupport = [
  { title: "現場の作業を、改善の仕組みへ", body: "業務の可視化、定型作業の自動化、資料・文章作成、情報整理。Codexを活用し、日々の作業を見直すところから始めます。" },
  { title: "使い方から、実運用まで伴走", body: "Codexの使い方を伝え、現場の業務に合わせて活用方法を設計。担当者が日々の仕事で使えるよう、研修と運用定着を支援します。" },
  { title: "不動産の現場理解を、改善に活かす", body: "不動産営業で培った現場理解をもとに、課題を具体的な言葉に整理。Codexを使って検証・改善を重ね、業務に合う仕組みを共に育てます。" },
  { title: "専門パートナーと支える実装体制", body: "Ekusidが課題整理・設計・活用定着を担当。専門的な実装は提携IT企業・外部パートナーと連携し、実運用につなげます。" },
];

export default function DxConsultingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-navy text-white overflow-hidden relative min-h-[560px] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <AnimatedHeroImage src="/dx-consulting-bg.webp" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        </div>

        <div className="container-base relative z-10 pb-4">
          <AnimatedSection>
            <SectionLabel>Codex Consulting</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mt-2 max-w-2xl">
              不動産業務に、
              <br />
              Codexを組み込む。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-white/70 text-lg leading-relaxed mt-6 max-w-xl">
              不動産の現場理解をもとに、集客から契約までの業務へCodex・AIを組み込み、導入から運用定着まで伴走します。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Pain points */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>こんなお悩みはありませんか？</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">
              多くの企業が抱える、業務の課題。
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
          <AnimatedSection delay={0.2}>
            <p className="text-emerald font-medium text-base mt-8 text-center">
              現場の優先順位を整理し、実行できる改善から共に進めます。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>提供サービス</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">業務効率化・コスト削減の支援</h2>
          </AnimatedSection>
          <AnimatedGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {serviceItems.map((item, i) => (
              <AnimatedItem
                key={item.title}
                className="bg-bg-light rounded-card p-8 border border-border-base"
              >
                <span className="text-emerald text-xs font-bold tracking-widest">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-navy font-bold text-lg mt-3 mb-3">{item.title}</h3>
                <p className="text-text-gray text-sm leading-relaxed">{item.body}</p>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Codex-powered Support</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">Codex活用型の伴走支援</h2>
            <p className="text-text-gray text-base leading-relaxed mb-8">
              現場の課題を整理し、Codexを活かして検証・改善します。ツールの使い方だけでなく、業務に組み込み、成果が出るまで共に取り組みます。
            </p>
          </AnimatedSection>
          <AnimatedGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {codexSupport.map((item, i) => (
              <AnimatedItem key={item.title} className="bg-bg-light rounded-card p-8 border border-border-base">
                <span className="text-emerald text-xs font-bold tracking-widest">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-navy font-bold text-lg mt-3 mb-3">{item.title}</h3>
                <p className="text-text-gray text-sm leading-relaxed">{item.body}</p>
              </AnimatedItem>
            ))}
          </AnimatedGroup>
        </div>
      </section>

      {/* How We Work */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-12">支援の流れ</h2>
          </AnimatedSection>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <AnimatedSection key={step.label} delay={i * 0.08}>
                <div className="flex items-start gap-6">
                  <div className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center shrink-0 font-bold text-sm">
                    {i + 1}
                  </div>
                  <div className="bg-white rounded-card p-6 flex-1 border border-border-base">
                    <p className="text-navy font-bold text-base mb-1">{step.label}</p>
                    <p className="text-text-gray text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy text-center">
        <div className="container-base">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              まずは現状をお聞かせください。
            </h2>
            <p className="text-white/60 mb-8">
              課題が明確でなくても構いません。お話を伺うことから始めます。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 hover:-translate-y-0.5 group"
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
