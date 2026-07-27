"use client";

import { ExternalLink } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

const partners = [
  {
    name: "株式会社志庵",
    nameEn: "Shian Inc.",
    url: "https://shian.space/",
    domain: "AI Workforce Transformation",
    description:
      "「人が現場に入り、企業の業務を変える」をモットーに、AI Workforce Transformation（AWT）を推進。年間処理2PB・構造化精度99.1%の実績を持ち、計測可能な成果に接続したAI実装・運用を提供。累計顧客売上350億円超の実績を誇るAI実装のリーディングカンパニー。",
    tags: ["AI実装", "業務自動化", "データ構造化", "AWT"],
    color: "emerald",
  },
];

export default function Partners() {
  return (
    <section className="section-padding bg-white">
      <div className="container-base">
        <div className="text-center mb-14">
          <AnimatedSection>
            <div className="flex justify-center">
              <SectionLabel>Partners</SectionLabel>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-4xl lg:text-5xl font-bold text-navy leading-tight tracking-tight mt-2">
              信頼できるパートナーと、
              <br />
              より高い成果を。
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-text-gray mt-4 max-w-xl mx-auto leading-relaxed">
              専門領域に特化した業務提携先と連携することで、
              お客様の課題に対して最適なソリューションを提供します。
            </p>
          </AnimatedSection>
        </div>

        <AnimatedGroup className="max-w-3xl mx-auto">
          {partners.map((p) => (
            <AnimatedItem key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-bg-light rounded-card p-8 lg:p-10 border border-border-base hover:border-emerald hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-6 mb-5">
                  <div>
                    <span className="text-xs font-medium text-emerald tracking-wider uppercase">
                      {p.domain}
                    </span>
                    <h3 className="text-2xl font-bold text-navy mt-1 group-hover:text-emerald transition-colors duration-300">
                      {p.name}
                    </h3>
                    <span className="text-sm text-text-gray">{p.nameEn}</span>
                  </div>
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-white border border-border-base flex items-center justify-center group-hover:bg-emerald group-hover:border-emerald transition-all duration-300">
                    <ExternalLink
                      size={16}
                      className="text-text-gray group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                </div>

                <p className="text-text-gray text-sm leading-[1.9] mb-6">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-emerald bg-emerald/10 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            </AnimatedItem>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
