import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Globe } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "サービス",
  description:
    "首都圏の中小不動産会社に特化したDX・Webマーケティング支援。業務改善から集客・研修・定着まで伴走。月額顧問は15万円から。",
  openGraph: {
    title: "サービス | Ekusid",
    description: "首都圏の中小不動産会社に特化したDX・Webマーケティング支援。業務改善から集客・研修・定着まで伴走。月額顧問は15万円から。",
    url: "https://ekusid.co.jp/services",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "株式会社Ekusid" }],
  },
};

const services = [
  {
    icon: BarChart3,
    number: "01",
    title: "DXコンサルティング",
    lead: "業務の課題を、ITで解決する。",
    body: "Codexを活用し、業務の可視化・定型作業の自動化・資料作成・情報整理を支援。使い方の研修から実運用までEkusidが伴走し、専門実装は提携IT企業・外部パートナーと連携します。",
    items: [
      "現状診断",
      "DXロードマップ",
      "Codex活用支援",
      "CRM・MA導入",
      "業務プロセス改善",
      "業務標準化",
      "社員研修",
      "運用定着支援",
    ],
    href: "/services/dx-consulting",
    color: "bg-navy",
  },
  {
    icon: Globe,
    number: "02",
    title: "Webマーケティング",
    lead: "Webサイトを、成長する営業資産へ。",
    body: "Webサイト・SEO・広告・SNSを組み合わせ、不動産会社の集客とブランディングを支援。月次レポートと改善提案を標準提供します。",
    items: [
      "コーポレートサイト制作",
      "LP制作",
      "SEO・記事制作",
      "UI/UX改善・LPO",
      "CRO・CTA改善",
      "Google・Meta広告",
      "SNS・ブランド支援",
      "月次分析・改善提案",
    ],
    href: "/services/web-marketing",
    color: "bg-emerald",
  },
];

const plans = [
  { title: "DX Advisory", price: "月額15万円〜", body: "月1回の定例、課題整理、DX相談・改善提案。まずDXに取り組みたい小規模企業向け。" },
  { title: "DX Consulting", price: "月額25万円〜", body: "月2回の定例、業務分析、ロードマップ策定、システム選定・進捗管理。改善を具体的に進めたい企業向け。" },
  { title: "DX Growth", price: "月額35万円〜", body: "Web集客、営業DX、KPI設計、施策実行支援。業務改善と売上向上を同時に目指す企業向け。" },
  { title: "DX Partner", price: "月額50万円〜", body: "複数プロジェクトの管理、導入、Web施策、社員教育。推進役として本格的なDXに伴走します。" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Services</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight mt-2 max-w-2xl">
              課題の分析から、
              <br />
              成果の実現まで。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-text-gray text-lg leading-relaxed mt-6 max-w-xl">
              DXコンサルティングとWebマーケティングの2軸で、
              首都圏の中小不動産会社の業務と集客を同時に改善します。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      <section className="pb-32 bg-white">
        <div className="container-base space-y-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={i * 0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-card border border-border-base overflow-hidden hover:shadow-card-hover transition-shadow duration-300">
                  {/* Left accent panel */}
                  <div className={`${service.color} lg:col-span-1 p-8 flex flex-col justify-between min-h-[200px] lg:min-h-auto`}>
                    <span className="text-white/30 text-4xl font-bold">{service.number}</span>
                    <Icon size={32} className="text-white/80" />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-4 p-8 lg:p-10 bg-white">
                    <h2 className="text-2xl font-bold text-navy mb-2">{service.title}</h2>
                    <p className="text-emerald text-sm font-medium mb-4">{service.lead}</p>
                    <p className="text-text-gray text-sm leading-relaxed mb-6">{service.body}</p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="bg-bg-light text-navy text-xs font-medium px-3 py-2 rounded-lg text-center"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 group"
                    >
                      詳しく見る
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Support Plans</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">月額顧問プラン</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {plans.map((plan, i) => (
              <AnimatedSection key={plan.title} delay={i * 0.1}>
                <div className="bg-white rounded-card p-8 h-full border border-border-base">
                  <h3 className="text-navy font-bold text-lg mb-3">{plan.title}</h3>
                  <p className="text-emerald font-medium text-base mb-4">{plan.price}</p>
                  <p className="text-text-gray text-sm leading-relaxed">{plan.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <p className="text-text-gray text-sm leading-relaxed mt-6">
            支援範囲・費用は課題に合わせて個別にお見積もりします。システム利用料・広告費・制作費・外部委託費等は別途。税の取り扱いはお見積書で明示します。
            個別プロジェクトやオンライン・対面の社員研修にも対応。専門実装は提携IT企業・外部パートナーと連携します。
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 group">
            支援プランを相談する
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
}
