"use client";

import { Building2, Layers, TrendingUp, HeartHandshake } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

const strengths = [
  {
    number: "01",
    icon: Building2,
    title: "不動産業界への\n深い理解",
    body: "不動産業務の現場を熟知しているから、的外れな提案をしません。業務文脈を理解した上でITを設計します。",
  },
  {
    number: "02",
    icon: Layers,
    title: "課題解決から\n実装まで一貫",
    body: "コンサルティングで終わらせない。設計から実装・改善まで、ワンストップで対応します。",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "成果につながる\nWeb戦略",
    body: "集客、問い合わせ獲得、AI対応まで。Webを成長し続ける営業資産へ進化させます。",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "伴走型で\n長期支援",
    body: "導入後も継続的にサポート。お客様の成長に合わせて仕組みをアップデートします。",
  },
];

export default function Strength() {
  return (
    <section className="section-padding bg-white">
      <div className="container-base">
        <div className="text-center mb-16">
          <AnimatedSection>
            <div className="flex justify-center">
              <SectionLabel>Why Ekusid</SectionLabel>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-4xl lg:text-5xl font-bold text-navy leading-tight tracking-tight mt-2">
              Ekusidが選ばれる
              <br />
              4つの理由。
            </h2>
          </AnimatedSection>
        </div>

        <AnimatedGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((s) => {
            const Icon = s.icon;
            return (
              <AnimatedItem
                key={s.number}
                className="group relative bg-bg-light rounded-card p-7 hover:bg-navy transition-all duration-300 cursor-default overflow-hidden"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-[11px] font-bold text-navy/25 group-hover:text-white/25 tracking-widest transition-colors duration-300">
                    {s.number}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-white group-hover:bg-white/10 flex items-center justify-center transition-colors duration-300">
                    <Icon
                      size={18}
                      className="text-navy group-hover:text-emerald transition-colors duration-300"
                    />
                  </div>
                </div>

                <h3 className="text-base font-bold text-navy group-hover:text-white transition-colors duration-300 whitespace-pre-line leading-snug mb-3">
                  {s.title}
                </h3>
                <p className="text-text-gray group-hover:text-white/65 text-sm leading-relaxed transition-colors duration-300">
                  {s.body}
                </p>

                {/* Emerald bottom accent */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </AnimatedItem>
            );
          })}
        </AnimatedGroup>
      </div>
    </section>
  );
}
