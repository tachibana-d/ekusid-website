"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end bg-navy overflow-hidden">
      <div aria-hidden="true" className={styles.scene}>
        <div className={styles.photo}>
          <Image src="/hero-realestate.webp" alt="" fill priority sizes="100vw" className="object-cover object-[60%_center]" />
        </div>
        <div className={styles.glow} />
        <div className={styles.grid} />
        <div className={styles.scan} />
        <div className={styles.dataFlow}>
          {Array.from({ length: 6 }, (_, index) => <span key={index} />)}
        </div>
        <svg className={styles.circuits} viewBox="0 0 1200 800" fill="none" preserveAspectRatio="xMidYMid slice">
          {["M660 80V200L760 300H1100", "M1200 140H970L860 250V470", "M1180 580H1030L930 480H760"].map((path, i) => (
            <g key={path}>
              <path d={path} stroke="currentColor" strokeOpacity="0.18" />
              <path d={path} pathLength="100" className={styles.signal} style={{ animationDelay: `${i * -3}s` }} />
            </g>
          ))}
          <g className={styles.nodes}>
            <circle cx="760" cy="300" r="4" />
            <circle cx="860" cy="250" r="4" />
            <circle cx="930" cy="480" r="4" />
          </g>
        </svg>
        <div className={styles.rings}><span /><span /></div>
      </div>

      {/* Top gradient — header readability (desktop) */}
      <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-navy/70 to-transparent pointer-events-none z-10" />

      {/* Bottom gradient — content readability on both breakpoints */}
      <div className="absolute bottom-0 inset-x-0 h-[60%] bg-gradient-to-t from-navy via-navy/80 to-transparent pointer-events-none z-10" />

      {/* Content */}
      <div className="relative z-20 w-full px-6 pb-12 pt-44 lg:container-base lg:pb-20 lg:px-10">
        {/* Eyebrow */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 1, y: 12 }}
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
          initial={reducedMotion ? false : { opacity: 1, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(24px,7vw,38px)] lg:text-[68px] xl:text-[80px] font-bold text-white leading-[1.1] tracking-tight mb-4"
        >
          「ITを導入する」から、
          <br />
          「ITを<span className={styles.highlight}>成果につなげる</span>」へ。
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 1, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/70 text-base lg:text-lg leading-relaxed mb-7"
        >
          Code X・AIを活かした業務改善と集客戦略で
          <br />
          不動産会社の成長に伴走する、DXパートナー。
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 1, y: 12 }}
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
