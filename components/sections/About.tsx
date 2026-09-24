"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, fadeUp } from "@/components/ui/AnimatedSection";
import { motion } from "framer-motion";

const pillars = [
  { label: "Code X導入", sub: "業務に組み込む設計" },
  { label: "業務効率化", sub: "集客から契約まで" },
  { label: "集客支援", sub: "問い合わせ後も改善" },
];

export default function About() {
  return (
    <section className="section-padding bg-white">
      <div className="container-base">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <AnimatedSection>
              <SectionLabel>About Ekusid</SectionLabel>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight tracking-tight mb-6">
                ITを導入するのではなく、
                <br />
                企業を進化させる。
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-text-gray text-base leading-[1.9] mb-4">
                Ekusidは、不動産会社向けCode X導入・活用コンサルティングを行う会社です。
                現場の業務を理解し、業務効率化と集客・マーケティングを一つの流れで支援します。
              </p>
              <p className="text-text-gray text-base leading-[1.9] mb-8">
                ツールを入れることがゴールではありません。
                集客、問い合わせ、物件提案、契約までの業務にCode X・AIを組み込み、課題整理から実行、社員研修、現場への定着まで伴走。
                専門的な実装は提携IT企業・外部パートナーと連携して進めます。
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-navy text-sm font-medium hover:text-emerald transition-colors duration-200 group"
              >
                会社について詳しく見る
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </AnimatedSection>
          </div>

          {/* Right: Visual */}
          <AnimatedSection delay={0.15}>
            <div className="relative">
              <div className="bg-bg-light rounded-card p-6 sm:p-10 lg:p-12">
                <p className="text-text-gray text-xs tracking-[0.15em] uppercase mb-8">
                  三位一体の支援
                </p>
                <AnimatedGroup>
                  {pillars.map((pillar, i) => (
                    <motion.div
                      key={pillar.label}
                      variants={fadeUp}
                      custom={i * 0.1}
                      className="flex items-center gap-4 mb-6 last:mb-0"
                    >
                      <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center shrink-0">
                        <span className="text-white text-xs font-bold">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <p className="text-navy font-bold text-base">{pillar.label}</p>
                        <p className="text-text-gray text-sm">{pillar.sub}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatedGroup>

                <div className="mt-10 pt-8 border-t border-border-base">
                  <p className="text-navy font-bold text-lg">
                    一気通貫の支援で
                    <br />
                    <span className="text-emerald">事業成長</span>を実現
                  </p>
                </div>
              </div>

              {/* Decorative accent */}
              <div className="absolute -top-3 -right-3 w-24 h-24 border-t-2 border-r-2 border-emerald rounded-tr-card opacity-40" />
              <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b-2 border-l-2 border-navy/20 rounded-bl-card" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
