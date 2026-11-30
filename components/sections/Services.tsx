"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/ui/SectionLabel";
import { ClipReveal, LineReveal, Parallax, Reveal, SlideReveal } from "@/components/ui/Motion";

const services = [
  {
    number: "01",
    accent: "業務効率化・自動化",
    title: "AI・IT導入支援",
    lead: "不動産の現場にAI・ITを組み込み、メール整理や書類作成などの定型業務を自動化。導入から研修・運用定着まで伴走します。",
    items: [
      "物件情報メールの自動整理",
      "Drive保存・AI分類",
      "書類の照合・下書き作成",
      "研修・運用定着",
    ],
    href: "/services/dx-consulting",
    image: "/service-ai-photo.webp",
    imageAlt: "AI・IT導入支援のイメージ",
    imageRatio: "aspect-[1920/780]",
  },
  {
    number: "02",
    accent: "Instagram・TikTok・動画",
    title: "SNS集客支援",
    lead: "Instagram・TikTokと物件紹介動画、Meta広告を組み合わせ、ポータルだけに頼らない集客の入口を作ります。",
    items: [
      "SNSの企画・運用支援",
      "物件紹介動画の制作",
      "Meta広告・エリア配信",
      "HP・LINEへの導線設計",
    ],
    href: "/services/web-marketing",
    image: "/service-sns-photo.webp",
    imageAlt: "SNS集客支援のイメージ",
    imageRatio: "aspect-[1920/640]",
    platforms: [
      { name: "Instagram", caption: "物件と会社の魅力を発信" },
      { name: "TikTok", caption: "物件紹介動画で届ける" },
      { name: "Meta広告", caption: "商圏エリアに絞って配信" },
    ],
  },
];

export default function Services() {
  return (
    <section className="bg-white py-28 lg:py-56 border-t border-border-base">
      <div className="container-base">
        <SlideReveal>
          <SectionHead en="Services" ja="サービス" className="mb-6" />
        </SlideReveal>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-snug tracking-tight mb-20 lg:mb-28">
          <LineReveal>業務にはAIを、集客にはSNSを。</LineReveal>
        </h2>

        <div className="flex flex-col gap-24 lg:gap-36">
          {services.map((service) => (
            <article key={service.number}>
              {/* Full-bleed panoramic photo at (near-)native ratio — edges stay intact */}
              <Reveal y={52} className="mb-10 lg:mb-12">
                <Link href={service.href} className="group block" aria-label={service.title}>
                  <ClipReveal className={`relative ${service.imageRatio} w-screen max-w-none left-1/2 -translate-x-1/2`}>
                    <Parallax amount={20} className="absolute inset-0">
                      <div className="relative h-[108%] w-full -mt-[2%]">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </Parallax>
                  </ClipReveal>
                </Link>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                <div>
                  <Reveal delay={0.05}>
                    <div className="flex items-center gap-3 mb-5">
                      <span className="w-8 h-px bg-emerald" />
                      <span className="font-display text-sm font-medium tracking-[0.2em] text-navy">
                        Service {service.number}
                      </span>
                      <span className="text-[11px] font-medium text-emerald tracking-wider">
                        {service.accent}
                      </span>
                    </div>
                    <h3 className="text-2xl lg:text-[28px] font-bold text-navy leading-snug mb-4">
                      {service.title}
                    </h3>
                    <p className="text-text-gray text-[15px] leading-[1.9] max-w-lg">{service.lead}</p>
                  </Reveal>
                </div>

                <div>
                  {"platforms" in service && service.platforms && (
                    <Reveal delay={0.1}>
                      <div className="grid grid-cols-3 gap-4 mb-8">
                        {service.platforms.map((platform) => (
                          <div key={platform.name} className="border-t-2 border-navy pt-3">
                            <p className="font-display text-lg lg:text-[22px] font-semibold text-navy leading-tight">
                              {platform.name}
                            </p>
                            <p className="text-[11px] text-text-gray mt-1.5 leading-relaxed">
                              {platform.caption}
                            </p>
                          </div>
                        ))}
                      </div>
                    </Reveal>
                  )}
                  <Reveal delay={0.12}>
                    <ul className="border-t border-border-base mb-8">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
