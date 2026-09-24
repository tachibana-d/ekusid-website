"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function Message() {
  return (
    <section className="relative py-28 lg:py-40 bg-navy overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-white/[0.02] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.02] translate-x-1/4 translate-y-1/4" />
        {/* Subtle grid */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {Array.from({ length: 25 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="600" stroke="white" strokeWidth="0.5" />
          ))}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="1200" y2={i * 50} stroke="white" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      <div className="container-base relative z-10 text-center">
        <AnimatedSection>
          <p className="text-emerald text-xs font-medium tracking-[0.25em] uppercase mb-8">
            Business Growth Through Technology.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="w-12 h-px bg-emerald mx-auto mb-8" />
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-8">
            企業が成長するために、
            <br />
            テクノロジーをもっと身近に。
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.25}>
          <p className="text-white/60 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            私たちは、お客様とともに未来を創るパートナーであり続けます。
            <br className="hidden lg:block" />
            不動産業界の知見とCode X・AIを融合し、
            <br className="hidden lg:block" />
            集客から契約までの業務を、成果へつなげ続けます。
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
