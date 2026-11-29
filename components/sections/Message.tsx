"use client";

import { Drift, LineReveal, Reveal } from "@/components/ui/Motion";

export default function Message() {
  return (
    <section className="relative bg-[#F2F7F4] py-28 lg:py-44 overflow-hidden">
      {/* Drifting outline type behind the statement */}
      <Drift
        amount={70}
        className="absolute top-10 left-0 pointer-events-none select-none"
      >
        <span className="font-display text-outline-navy text-[20vw] lg:text-[210px] font-semibold leading-none tracking-tight">
          Growth — Growth — Growth
        </span>
      </Drift>

      <div className="container-base relative">
        <Reveal>
          <p className="font-display text-emerald text-xs font-medium tracking-[0.3em] uppercase mb-10">
            Business Growth Through Technology.
          </p>
        </Reveal>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-navy leading-[1.25] tracking-tight mb-10">
          <LineReveal>企業が成長するために、</LineReveal>
          <LineReveal delay={0.12}>テクノロジーをもっと身近に。</LineReveal>
        </h2>

        <Reveal delay={0.2}>
          <p className="text-text-gray text-base lg:text-lg leading-[2] max-w-2xl">
            私たちは、お客様とともに未来を創るパートナーであり続けます。
            不動産業界の知見とCodex・AIを融合し、
            集客から契約までの業務を、成果へつなげ続けます。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
