import type { Metadata } from "next";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "DXコンサルティング",
  description:
    "業務フロー改善・AI活用・クラウド導入・業務自動化を伴走型でサポート。IT担当者がいない不動産会社・中小企業のDX推進をワンストップで支援します。",
  openGraph: {
    title: "DXコンサルティング | Ekusid",
    description: "業務フロー改善・AI活用・クラウド導入・業務自動化を伴走型でサポート。IT担当者がいない不動産会社・中小企業のDX推進をワンストップで支援します。",
    url: "https://ekusid.co.jp/services/dx-consulting",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "株式会社Ekusid" }],
  },
};

const pains = [
  "業務がExcelと紙に依存している",
  "属人化していてノウハウが引き継げない",
  "DXを始めたいが何から手をつければいいか分からない",
  "導入したシステムが使われていない",
  "IT担当者がいないのに相談できる先がない",
  "コンサルに頼んだが実装まで対応してもらえなかった",
];

const serviceItems = [
  {
    title: "現状診断・DXロードマップ策定",
    body: "仲介・管理業務のフローを可視化し、現状を診断。優先順位を付けた改善ロードマップを作成します。",
  },
  {
    title: "システム導入支援",
    body: "不動産管理システム・CRM・MAの選定、設定、定着を支援。専門的な実装は提携IT企業・外部パートナーと連携します。",
  },
  {
    title: "業務プロセス改善・AI活用",
    body: "手作業や属人化を見直し、業務を標準化。CodexなどのAI活用も含め、情報整理・資料作成・定型業務の効率化を支援します。",
  },
  {
    title: "社員研修・定着支援",
    body: "ツールやAIの使い方を現場に合わせて伝え、運用トレーニングとマニュアル整備を支援。導入後も継続的に改善します。",
  },
];

const steps = [
  { label: "ヒアリング・課題分析", desc: "現場の課題を丁寧にヒアリングし、根本原因を特定します。" },
  { label: "改善提案・ロードマップ設計", desc: "優先度と実現可能性を考慮した改善計画を提案します。" },
  { label: "ツール選定・実装支援", desc: "最適なツールを選定し、導入から定着まで支援します。" },
  { label: "運用定着・伴走改善", desc: "導入後も継続的にモニタリングし、改善を重ねます。" },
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
            <SectionLabel>DX Consulting</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mt-2 max-w-2xl">
              業務の課題を、
              <br />
              ITで解決する。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-white/70 text-lg leading-relaxed mt-6 max-w-xl">
              不動産の現場理解とCodexの活用を掛け合わせ、課題整理から使い方の研修・実運用まで伴走します。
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
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">4つの支援領域</h2>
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
              現場の課題を整理し、Codexを活かして検証・改善する。使い方を伝えるところから、実際の業務で活用できる状態まで共に取り組みます。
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
