"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/ui/SectionLabel";
import { LineReveal, Parallax, Reveal } from "@/components/ui/Motion";

const services = [
  {
    number: "01",
    accent: "Codex導入・活用",
    title: "業務効率化・コスト削減支援",
    lead: "不動産の現場にCodex・AIを組み込み、定型業務の効率化から研修・運用定着まで伴走します。",
    items: ["問い合わせ対応・物件提案", "資料・初期費用概算", "契約書類の作成補助", "研修・運用定着"],
    href: "/services/dx-consulting",
    image: "/dx-consulting-bg.webp",
    imageAlt: "業務効率化支援のイメージ",
  },
  {
    number: "02",
    accent: "集客から契約まで",
    title: "集客・マーケティング支援",
    lead: "SNS・Webサイト・広告を活用し、集客から問い合わせ後の顧客対応まで一気通貫で整えます。",
    items: ["SNS・コンテンツ企画", "Webサイト・LP改善", "Google・Meta広告", "問い合わせ導線設計"],
    href: "/services/web-marketing",
    image: "/web-marketing-bg.webp",
    imageAlt: "集客・マーケティング支援のイメージ",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-28 lg:py-44 border-t border-border-base">
      <div className="container-base">
        <Reveal>
          <SectionHead en="Services" ja="サービス" className="mb-6" />
        </Reveal>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-snug tracking-tight mb-20 lg:mb-28">
          <LineReveal>不動産会社の業務に、Codexを組み込む。</LineReveal>
        </h2>

        <div className="flex flex-col gap-24 lg:gap-36">
          {services.map((service, i) => {
            const flip = i % 2 === 1;
            return (
              <div
                key={service.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                {/* Photo — large, straight corners, parallax inside */}
                <Reveal
                  y={52}
                  className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
                >
                  <Link href={service.href} className="group block" aria-label={service.title}>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Parallax amount={34} className="absolute inset-0">
                        <div className="relative h-[114%] w-full -mt-[4%]">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 58vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </Parallax>
                    </div>
                  </Link>
                </Reveal>

                {/* Text */}
                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <Reveal delay={0.1}>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="w-8 h-px bg-emerald" />
                      <span className="font-display text-sm font-medium tracking-[0.2em] text-navy">
                        Service {service.number}
                      </span>
                      <span className="text-[11px] font-medium text-emerald tracking-wider">
                        {service.accent}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal delay={0.16}>
                    <h3 className="text-2xl lg:text-[28px] font-bold text-navy leading-snug mb-4">
                      {service.title}
                    </h3>
                    <p className="text-text-gray text-[15px] leading-[1.9] mb-7">{service.lead}</p>
                  </Reveal>

                  <Reveal delay={0.22}>
                    <ul className="border-t border-border-base mb-9">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-3 border-b border-border-base py-3 text-sm text-text-primary"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  <Reveal delay={0.28}>
                    <Link
                      href={service.href}
                      className="group inline-flex items-center gap-3 pl-7 pr-5 py-3.5 bg-navy text-white text-sm font-medium rounded-full transition-colors duration-300 hover:bg-navy-light"
                    >
                      詳しく見る
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
