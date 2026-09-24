"use client";

import { Building2, Layers, TrendingUp, HeartHandshake } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection, AnimatedGroup, AnimatedItem } from "@/components/ui/AnimatedSection";

const strengths = [
  {
    number: "01",
    icon: Building2,
    title: "不動産業務を\n深く理解",
    body: "不動産営業の現場経験を持つ代表が直接担当。集客から契約までの業務と、現場が抱える課題を具体的に整理します。",
  },
  {
    number: "02",
    icon: Layers,
    title: "Code Xを業務に\n組み込む",
    body: "使い方を教えるだけでなく、各社の業務に合わせて設計。専門実装は提携IT企業・外部パートナーと連携します。",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "集客から契約まで\n導線をつなぐ",
    body: "SNS・サイト・広告で集客し、問い合わせ後の顧客対応や追客まで見据えて改善します。",
  },
  {
    number: "04",
    icon: HeartHandshake,
    title: "導入・研修・定着まで\n伴走",
    body: "月額顧問・個別プロジェクト・研修に対応。導入して終わりにせず、使われる仕組みへ改善します。",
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
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy leading-tight tracking-tight mt-2">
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
                className="group relative bg-bg-light rounded-card p-6 sm:p-7 hover:bg-navy transition-all duration-300 cursor-default overflow-hidden"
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
