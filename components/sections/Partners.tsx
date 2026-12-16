"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionLabel";
import { Reveal, SlideReveal } from "@/components/ui/Motion";

const partners = [
  {
    name: "株式会社志庵",
    nameEn: "Shian Inc.",
    url: "https://shian.space/",
    domain: "AI Workforce Transformation",
    description:
      "「人が現場に入り、企業の業務を変える」をモットーに、AI Workforce Transformation（AWT）を推進。年間処理2PB・構造化精度99.1%の実績を持ち、計測可能な成果に接続したAI実装・運用を提供。累計顧客売上350億円超の実績を誇るAI実装のリーディングカンパニー。",
    tags: ["AI実装", "業務自動化", "データ構造化", "AWT"],
  },
];

export default function Partners() {
  return (
    <section className="bg-white py-28 lg:py-44">
      <div className="container-base">
        <SlideReveal>
          <SectionHead en="Partners" ja="提携パートナー" className="mb-8" />
        </SlideReveal>
        <Reveal delay={0.1}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-snug tracking-tight mb-5">
            信頼できるパートナーと、より高い成果を。
          </h2>
          <p className="text-text-gray leading-[1.9] max-w-2xl mb-16 lg:mb-20">
            専門領域に特化した業務提携先と連携することで、
            お客様の課題に対して最適なソリューションを提供します。
          </p>
        </Reveal>

        <div className="max-w-4xl">
          {partners.map((p) => (
            <Reveal key={p.name} y={44}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-white/0 bg-navy-deep p-8 sm:p-12 lg:p-14 transition-colors duration-500 hover:bg-navy"
              >
                <div className="flex items-start justify-between gap-6 mb-6">
                  <div>
                    <span className="font-display text-xs font-medium text-emerald tracking-[0.2em] uppercase">
                      {p.domain}
                    </span>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white mt-2">{p.name}</h3>
                    <span className="font-display text-sm text-white/40">{p.nameEn}</span>
                  </div>
                  <span className="shrink-0 w-11 h-11 rounded-full border border-white/25 flex items-center justify-center transition-all duration-300 group-hover:bg-emerald group-hover:border-emerald">
                    <ArrowUpRight
                      size={17}
                      className="text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>

                <p className="text-white/60 text-sm leading-[2] mb-8 max-w-2xl">{p.description}</p>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium text-white/80 border border-white/20 px-3.5 py-1.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
