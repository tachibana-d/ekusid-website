"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";

export default function AboutHero() {
  return (
    <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-white overflow-hidden relative min-h-[520px] sm:min-h-[560px]">
      <div className="absolute inset-0 overflow-hidden">
        <AnimatedHeroImage src="/about-bg-new.png" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      <div className="container-base relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel>About Ekusid</SectionLabel>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight mt-2 max-w-xl"
        >
          ITで、企業を
          <br />
          進化させる。
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg leading-relaxed mt-5 sm:mt-6 max-w-md"
        >
          不動産業界の現場を知るプロが、
          <br />
          テクノロジーで課題を解決します。
        </motion.p>
      </div>
    </section>
  );
}
