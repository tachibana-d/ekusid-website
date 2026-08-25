import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Globe } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "サービス",
  description:
    "EkusidのDXコンサルティングとWebマーケティングサービス。業務改善からAI活用、SEO・AIO対策まで一貫して支援します。",
  openGraph: {
    title: "サービス | Ekusid",
    description: "EkusidのDXコンサルティングとWebマーケティングサービス。業務改善からAI活用、SEO・AIO対策まで一貫して支援します。",
    url: "https://ekusid.co.jp/services",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "合同会社Ekusid" }],
  },
};

const services = [
  {
    icon: BarChart3,
    number: "01",
    title: "DXコンサルティング",
    lead: "業務の課題を、ITで解決する。",
    body: "IT担当者がいなくても大丈夫です。不動産業界の業務を理解したコンサルタントが、課題の発見から仕組みの設計・実装・改善まで、長期的に伴走します。",
    items: [
      "業務改善コンサルティング",
      "DX推進支援",
      "AI活用支援",
      "クラウド導入",
      "業務フロー改善",
      "業務自動化",
      "IT導入支援",
      "伴走型コンサルティング",
    ],
    href: "/services/dx-consulting",
    color: "bg-navy",
  },
  {
    icon: Globe,
    number: "02",
    title: "Webマーケティング",
    lead: "Webサイトを、成長する営業資産へ。",
    body: "制作して終わりではありません。SEO・AIO・AI相談ページ・質問ログ分析を組み合わせ、継続的に成果を高めるマーケティング基盤を構築します。",
    items: [
      "コーポレートサイト制作",
      "LP制作",
      "SEO対策・AIO対策",
      "UI/UX改善・LPO",
      "CRO・CTA改善",
      "AI相談ページ導入",
      "質問ログ分析",
      "Web改善コンサルティング",
    ],
    href: "/services/web-marketing",
    color: "bg-emerald",
  },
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
              企業の業務と集客を同時に改善します。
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
    </>
  );
}
