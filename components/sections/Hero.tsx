"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";

export default function Hero() {
  return (
    <>
      {/* ===== MOBILE: stacked layout ===== */}
      <section className="lg:hidden bg-navy">
        {/* spacer for fixed header */}
        <div className="h-16" />

        {/* Full image at natural 3:2 ratio */}
        <div className="relative w-full aspect-[3/2] overflow-hidden">
          <AnimatedHeroImage src="/hero-realestate.webp" alwaysContain />
        </div>

        {/* Content below image */}
        <div className="px-6 pt-10 pb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-emerald" />
            <span className="text-emerald text-xs font-medium tracking-[0.2em] uppercase">
              DX × Web Marketing
            </span>
          </div>
          <h1 className="text-[36px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            不動産に、
            <br />
            <span className="text-emerald">IT</span>という
            <br />
            新しい価値を。
          </h1>
          <p className="text-white/70 text-base leading-relaxed mb-8">
            業務改善とWeb戦略を通じて
            <br />
            企業の成長を支援する、DXパートナー。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 group"
            >
              サービスを見る
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/50 text-white text-sm font-medium rounded-btn hover:bg-white/10 hover:border-white transition-all duration-300"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* ===== DESKTOP: full-screen overlay ===== */}
      <section className="hidden lg:flex relative min-h-screen flex-col justify-end bg-navy overflow-hidden">
        {/* Full image background */}
        <AnimatedHeroImage src="/hero-realestate.webp" alwaysContain />

        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-navy/60 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-navy/90 to-transparent pointer-events-none z-10" />

        {/* Content at bottom */}
        <div className="container-base relative z-20 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-emerald" />
            <span className="text-emerald text-xs font-medium tracking-[0.2em] uppercase">
              DX × Web Marketing
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[68px] xl:text-[80px] font-bold text-white leading-[1.05] tracking-tight mb-5"
          >
            不動産に、
            <br />
            <span className="text-emerald">IT</span>という
            <br />
            新しい価値を。
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/70 text-lg leading-relaxed mb-8 max-w-sm"
          >
            業務改善とWeb戦略を通じて
            <br />
            企業の成長を支援する、DXパートナー。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-4 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-btn group"
            >
              サービスを見る
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 border border-white/50 text-white text-sm font-medium rounded-btn hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-0.5"
            >
              お問い合わせ
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
