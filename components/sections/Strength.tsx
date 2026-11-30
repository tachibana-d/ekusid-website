"use client";

import { SectionHead } from "@/components/ui/SectionLabel";
import { Reveal, SlideReveal } from "@/components/ui/Motion";

const strengths = [
  {
    number: "01",
    title: "不動産業務を深く理解",
    body: "不動産営業の現場経験を持つ代表が直接担当。集客から契約までの業務と、現場が抱える課題を具体的に整理します。",
  },
  {
    number: "02",
    title: "AI・ITを業務に組み込む",
    body: "ツールを入れるだけでなく、各社の業務に合わせて設計。専門実装は提携IT企業・外部パートナーと連携します。",
  },
  {
    number: "03",
    title: "集客から契約まで導線をつなぐ",
    body: "SNS・サイト・広告で集客し、問い合わせ後の顧客対応や追客まで見据えて改善します。",
  },
  {
    number: "04",
    title: "導入・研修・定着まで伴走",
    body: "月額顧問・個別プロジェクト・研修に対応。導入して終わりにせず、使われる仕組みへ改善します。",
  },
];

export default function Strength() {
  return (
    <section className="relative bg-navy py-28 lg:py-56 overflow-hidden">
      {/* Oversized ghost type in the background */}
      <span
        aria-hidden="true"
        className="font-display text-outline-white absolute -top-4 right-0 text-[22vw] lg:text-[240px] font-semibold leading-none select-none pointer-events-none"
      >
        Why
      </span>

      <div className="container-base relative">
        <SlideReveal>
          <SectionHead en="Why Ekusid" ja="選ばれる理由" dark className="mb-8" />
        </SlideReveal>
        <Reveal delay={0.1}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug tracking-tight mb-16 lg:mb-24">
            Ekusidが選ばれる4つの理由。
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14">
          {strengths.map((s, i) => (
            <Reveal key={s.number} delay={(i % 2) * 0.12}>
              <div className="group border-t border-white/15 py-9 lg:py-11 transition-colors duration-500 hover:border-emerald/60">
                <div className="flex items-start gap-6">
                  <span className="font-display text-4xl lg:text-5xl font-semibold text-white/20 transition-colors duration-500 group-hover:text-emerald">
                    {s.number}
                  </span>
                  <div>
                    <h3 className="text-lg lg:text-xl font-bold text-white leading-snug mb-3">
                      {s.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-[1.9] max-w-md">{s.body}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="border-t border-white/15" aria-hidden="true" />
      </div>
    </section>
  );
}
