"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-end bg-navy overflow-hidden">
      {/* Full image — always contained, never cropped */}
      <AnimatedHeroImage src="/hero-realestate.webp" alwaysContain />

      {/* Top gradient — header readability (desktop) */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-navy/70 to-transparent pointer-events-none z-10 hidden lg:block" />

      {/* Bottom gradient — content readability on both breakpoints */}
      <div className="absolute bottom-0 inset-x-0 h-[60%] bg-gradient-to-t from-navy via-navy/80 to-transparent pointer-events-none z-10" />

      {/* Content */}
      <div className="relative z-20 px-6 pb-12 pt-4 lg:container-base lg:pb-20 lg:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-5"
        >
          <span className="w-6 h-px bg-emerald" />
          <span className="text-emerald text-xs font-medium tracking-[0.2em] uppercase">
            DX × Web Marketing
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[38px] lg:text-[68px] xl:text-[80px] font-bold text-white leading-[1.1] tracking-tight mb-4"
        >
          不動産に、
          <br />
          <span className="text-emerald">IT</span>という
          <br />
          新しい価値を。
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/70 text-base lg:text-lg leading-relaxed mb-7"
        >
          Codexを活かした業務改善とWeb戦略で
          <br />
          不動産会社の成長に伴走する、DXパートナー。
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-btn group"
          >
            サービスを見る
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/50 text-white text-sm font-medium rounded-btn hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-0.5"
          >
            お問い合わせ
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
