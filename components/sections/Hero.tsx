"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { LineReveal, Parallax } from "@/components/ui/Motion";
import OpeningLoader from "@/components/ui/OpeningLoader";
import HeroTech from "@/components/ui/HeroTech";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // As the hero scrolls away, its photo softens, swells and dims —
  // a smooth hand-off into the next section.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const mediaBlur = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const mediaFilter = useTransform(mediaBlur, (v) => `blur(${v.toFixed(1)}px)`);
  const mediaOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-end bg-navy-deep overflow-hidden"
    >
      <OpeningLoader onDone={() => setIntroDone(true)} />

      {/* Background photo: parallax inside, blur/scale/dim as the section leaves */}
      <motion.div
        className="absolute inset-0"
        style={
          reducedMotion
            ? undefined
            : { scale: mediaScale, filter: mediaFilter, opacity: mediaOpacity }
        }
        aria-hidden="true"
      >
        <Parallax amount={56} className="h-full w-full">
          <div className="relative h-[112%] w-full -mt-[3%]">
            <Image
              src="/hero-realestate-clean.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[62%_center]"
            />
          </div>
        </Parallax>
        {/* Navy wash: heavier on the left where the type sits */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/70 to-navy/25" />
        {/* On mobile the type is centred, so even the wash out a little */}
        <div className="absolute inset-0 bg-navy-deep/35 lg:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-navy-deep/90 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy-deep/60 to-transparent" />
      </motion.div>

      {/* High-tech overlay: grid, circuit trace, scanline, particles */}
      <HeroTech active={introDone} />

      {/* Content — left aligned, generous air. Reveals are gated on the intro loader. */}
      <div className="relative z-20 w-full px-6 pt-24 pb-16 my-auto lg:container-base lg:px-10 lg:pt-40 lg:pb-24 lg:my-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={introDone ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
          className="flex items-center justify-center gap-3 mb-7 lg:justify-start"
        >
          <span className="w-10 h-px bg-emerald" />
          <span className="font-display text-emerald text-xs font-medium tracking-[0.3em] uppercase">
            DX × Web Marketing
          </span>
        </motion.div>

        <h1 className="text-white font-bold leading-[1.14] tracking-tight text-[clamp(24px,7vw,84px)] mb-6 text-center lg:text-left">
          <LineReveal active={introDone} delay={0.1} className="whitespace-nowrap">
            「ITを導入する」から、
          </LineReveal>
          <LineReveal active={introDone} delay={0.26} className="whitespace-nowrap">
            <span>
              「ITを<span className="text-shimmer-emerald">成果につなげる</span>」へ。
            </span>
          </LineReveal>
        </h1>

        <motion.p
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 18 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/70 text-base lg:text-lg leading-[1.9] mb-10 max-w-xl mx-auto text-center lg:mx-0 lg:text-left"
        >
          AI・ITを活かした業務改善とSNS集客で
          <br />
          不動産会社の成長に伴走する、DXパートナー。
        </motion.p>

        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: reducedMotion ? 0 : 14 }}
          transition={{ duration: 0.8, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-4 lg:justify-start"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 pl-7 pr-5 py-4 bg-emerald text-white text-sm font-medium rounded-full transition-all duration-300 hover:bg-emerald-light"
          >
            サービスを見る
            <span className="w-1.5 h-1.5 rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 pl-7 pr-5 py-4 border border-white/50 text-white text-sm font-medium rounded-full transition-all duration-300 hover:bg-white hover:text-navy"
          >
            無料相談
            <span className="w-1.5 h-1.5 rounded-full bg-emerald transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Bottom strip: scroll cue + outline wordmark */}
      <div className="relative z-20 px-6 lg:container-base lg:px-10 pb-8 flex items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={introDone ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.95 }}
          className="flex items-center gap-3 shrink-0"
        >
          <span className="relative flex h-9 w-[1px] overflow-hidden bg-white/20">
            {!reducedMotion && (
              <motion.span
                className="absolute left-0 top-0 h-3 w-[1px] bg-emerald"
                animate={{ y: [-12, 36] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </span>
          <span className="font-display text-white/50 text-[11px] tracking-[0.3em] uppercase">
            Scroll
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={introDone ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.85 }}
          aria-hidden="true"
          className="font-display text-outline-white font-semibold uppercase leading-none tracking-tight text-[clamp(28px,6vw,72px)] select-none"
        >
          Real Estate × Technology
        </motion.p>
      </div>
    </section>
  );
}
