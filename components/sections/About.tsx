"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionLabel";
import { LineReveal, Parallax, Reveal } from "@/components/ui/Motion";

const pillars = [
  { label: "AI・IT導入", sub: "業務に組み込む設計" },
  { label: "業務効率化・自動化", sub: "集客から契約まで" },
  { label: "SNS集客支援", sub: "問い合わせ後も改善" },
];

export default function About() {
  return (
    <section className="bg-white py-28 lg:py-44">
      <div className="container-base">
        <Reveal>
          <SectionHead en="About" ja="会社について" className="mb-14 lg:mb-20" />
        </Reveal>

        <h2 className="text-[clamp(28px,4.6vw,52px)] font-bold text-navy leading-[1.3] tracking-tight mb-14 lg:mb-20">
          <LineReveal className="whitespace-nowrap">ITを導入するのではなく、</LineReveal>
          <LineReveal delay={0.12} className="whitespace-nowrap">
            企業を進化させる。
          </LineReveal>
        </h2>

        {/* Panoramic photo at its native wide ratio — no hard cropping */}
        <Reveal y={48} className="mb-14 lg:mb-20">
          <div className="relative aspect-[1920/660] overflow-hidden">
            <Parallax amount={22} className="absolute inset-0">
              <div className="relative h-[108%] w-full -mt-[2%]">
                <Image
                  src="/about-bg.webp"
                  alt="Ekusidの支援イメージ"
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </Parallax>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
          <div>
            <Reveal delay={0.1}>
              <p className="text-text-gray text-base leading-[2] mb-5">
                Ekusidは、不動産会社向けにAI・IT導入支援とSNS集客支援を行う会社です。
                現場の業務を理解し、業務効率化と集客を一つの流れで支援します。
              </p>
              <p className="text-text-gray text-base leading-[2] mb-10">
                ツールを入れることがゴールではありません。
                集客、問い合わせ、物件提案、契約までの業務にAI・ITを組み込み、課題整理から実行、社員研修、現場への定着まで伴走。
                専門的な実装は提携IT企業・外部パートナーと連携して進めます。
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 pl-7 pr-5 py-3.5 bg-navy text-white text-sm font-medium rounded-full transition-colors duration-300 hover:bg-navy-light"
              >
                会社について詳しく見る
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>

          {/* Three pillars — hairline rows */}
          <div>
            <Reveal>
              <p className="font-display text-text-gray text-xs font-medium tracking-[0.25em] uppercase mb-2">
                三位一体の支援
              </p>
            </Reveal>
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.label} delay={i * 0.12}>
                <div className="border-t border-border-base py-6">
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-emerald text-sm font-semibold tracking-widest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-navy font-bold text-xl mb-1">{pillar.label}</p>
                      <p className="text-text-gray text-sm">{pillar.sub}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="text-navy font-bold text-lg border-t border-border-base pt-7">
                一気通貫の支援で、事業成長を実現します。
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
