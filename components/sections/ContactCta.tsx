"use client";

import Link from "next/link";
import { LineReveal, Reveal } from "@/components/ui/Motion";
import LineButton from "@/components/ui/LineButton";

export default function ContactCta() {
  return (
    <section className="bg-navy-deep py-28 lg:py-40 relative overflow-hidden">
      <span
        aria-hidden="true"
        className="font-display text-outline-white absolute -bottom-8 left-0 text-[20vw] lg:text-[220px] font-semibold leading-none select-none pointer-events-none"
      >
        Contact
      </span>

      <div className="container-base relative">
        <Reveal>
          <p className="font-display text-emerald text-xs font-medium tracking-[0.3em] uppercase mb-8">
            Contact
          </p>
        </Reveal>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.25] tracking-tight mb-8">
          <LineReveal>まずはお気軽に</LineReveal>
          <LineReveal delay={0.12}>ご相談ください。</LineReveal>
        </h2>

        <Reveal delay={0.2}>
          <p className="text-white/60 text-base leading-[2] mb-12">
            課題が明確でなくても構いません。
            <br />
            現状をお聞かせいただくことから始めます。
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 pl-8 pr-6 py-4 bg-emerald text-white text-sm font-medium rounded-full transition-colors duration-300 hover:bg-emerald-light"
            >
              30分無料相談はこちら
              <span className="w-1.5 h-1.5 rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <LineButton />
          </div>
          <p className="text-white/50 text-xs mt-5">
            LINEは友だち追加後、トークでそのまま相談できます。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
