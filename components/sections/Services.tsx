"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Globe } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedHoverCard } from "@/components/ui/AnimatedSection";

const services = [
  {
    icon: BarChart3,
    title: "DXコンサルティング",
    lead: "不動産の現場課題を、Codexを活かして改善。業務の可視化・定型作業の自動化から、使い方の研修・実運用まで伴走します。",
    items: ["現状診断・DXロードマップ", "システム選定・導入", "AI活用・業務プロセス改善", "社員研修・定着支援"],
    href: "/services/dx-consulting",
    accent: "Codex活用型の伴走支援",
  },
  {
    icon: Globe,
    title: "Webマーケティング",
    lead: "不動産会社の集客とブランディングを支援。サイト制作・SEO・広告・SNSを組み合わせ、月次レポートと改善提案で成果を追求します。",
    items: ["Webサイト制作・改善", "SEO・コンテンツ戦略", "Web広告運用", "SNS・ブランディング"],
    href: "/services/web-marketing",
    accent: "集客から改善まで",
  },
];

export default function Services() {
  return (
    <section className="section-padding bg-bg-light">
      <div className="container-base">
        <div className="text-center mb-16">
          <AnimatedSection>
            <div className="flex justify-center">
              <SectionLabel>Services</SectionLabel>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-4xl lg:text-5xl font-bold text-navy leading-tight tracking-tight mt-2">
              課題の分析から、成果の実現まで。
            </h2>
          </AnimatedSection>
        </div>

        <AnimatedGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <AnimatedHoverCard
                key={service.title}
                className="group bg-white rounded-card p-8 lg:p-10 border border-border-base hover:border-emerald hover:shadow-card-hover transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center group-hover:bg-emerald/10 transition-colors duration-300">
                    <Icon size={22} className="text-navy group-hover:text-emerald transition-colors duration-300" />
                  </div>
                  <span className="text-[11px] font-medium text-text-gray tracking-wider bg-bg-light px-3 py-1 rounded-full">
                    {service.accent}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-text-gray text-sm leading-relaxed mb-6">{service.lead}</p>

                <ul className="space-y-2 mb-8">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-text-gray">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-navy group-hover:text-emerald transition-colors duration-200"
                >
                  詳しく見る
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </AnimatedHoverCard>
            );
          })}
        </AnimatedGroup>
      </div>
    </section>
  );
}
