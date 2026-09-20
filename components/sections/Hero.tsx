"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end bg-navy overflow-hidden">
      <div aria-hidden="true" className={`${styles.scene} ${paused ? styles.paused : ""}`}>
        <div className={styles.photo}>
          <Image src="/hero-realestate.webp" alt="" fill priority sizes="100vw" className="object-cover object-[60%_center]" />
        </div>
        <div className={styles.glow} />
        <div className={styles.grid} />
        <div className={styles.scan} />
      </div>
      <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="absolute right-6 top-24 z-20 rounded-btn border border-white/30 bg-navy/70 px-4 py-3 text-xs text-white hover:bg-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald motion-reduce:hidden">
        {paused ? "背景の動きを再開" : "背景の動きを停止"}
      </button>

      {/* Top gradient — header readability (desktop) */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-navy/70 to-transparent pointer-events-none z-10" />

      {/* Bottom gradient — content readability on both breakpoints */}
      <div className="absolute bottom-0 inset-x-0 h-[60%] bg-gradient-to-t from-navy via-navy/80 to-transparent pointer-events-none z-10" />

      {/* Content */}
      <div className="relative z-20 w-full px-6 pb-12 pt-44 lg:container-base lg:pb-20 lg:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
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
          initial={reducedMotion ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(24px,7vw,38px)] lg:text-[68px] xl:text-[80px] font-bold text-white leading-[1.1] tracking-tight mb-4"
        >
          「ITを導入する」から、
          <br />
          「ITを<span className="text-emerald">成果につなげる</span>」へ。
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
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
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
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
