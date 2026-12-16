import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionLabel, { SectionHead } from "@/components/ui/SectionLabel";
import PageHero, { GhostText } from "@/components/ui/PageHero";
import Marquee from "@/components/sections/Marquee";
import ContactCta from "@/components/sections/ContactCta";
import { Drift, LineReveal, Parallax, Reveal, SlideReveal } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: "サービス",
  description:
    "不動産会社向けAI・IT導入支援とSNS集客支援。業務効率化と集客を、導入から運用定着まで伴走します。",
  openGraph: {
    title: "サービス | Ekusid",
    description: "不動産会社向けAI・IT導入支援とSNS集客支援。業務効率化と集客を、導入から運用定着まで伴走します。",
    url: "https://ekusid.com/services",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const services = [
  {
    number: "01",
    title: "AI・IT導入支援",
    lead: "日々の業務にAI・ITを組み込み、現場の時間を取り戻す。",
    body: "物件情報メールの自動整理、Drive保存・AI分類、金融機関向け書類の照合、メール返信や契約書類の下書き作成などを支援。最終確認は人が行う前提で、研修から実運用まで伴走します。",
    items: [
      "業務フロー可視化",
      "AI活用設計",
      "定型作業の自動化",
      "メール・書類の自動整理",
      "資料・文章作成",
      "契約書類の作成補助",
      "社員研修",
      "運用定着支援",
    ],
    href: "/services/dx-consulting",
    image: "/service-ai-photo.webp",
    imageWidth: 1920,
    imageHeight: 780,
    imageAlt: "オフィスでAI・IT活用に取り組む様子",
    imagePosition: "object-center",
  },
  {
    number: "02",
    title: "SNS集客支援",
    lead: "集客から問い合わせ後の対応、契約までの導線を整える。",
    body: "Instagram・TikTokの発信、物件紹介動画、Meta広告を組み合わせ、ポータルだけに頼らない集客の入口を設計。増えた問い合わせを効率的に処理する業務改善にもつなげます。",
    items: [
      "SNS企画・運用支援",
      "物件紹介動画の制作",
      "Meta広告・エリア配信",
      "HP・LP改善",
      "LINE公式への導線設計",
      "問い合わせ後の追客設計",
      "Instagram・TikTok",
      "月次分析・改善提案",
    ],
    href: "/services/web-marketing",
    image: "/service-sns-photo.webp",
    imageWidth: 1920,
    imageHeight: 640,
    imageAlt: "SNS向けの物件紹介コンテンツを制作する様子",
    imagePosition: "object-center",
  },
  {
    number: "03",
    title: "地域密着型LINEサービス",
    lead: "成約後も、街の話題でお客様とつながる。",
    body: "LINE公式アカウントで地域の暮らしに役立つ情報を配信し、住み替えやリフォームの相談にはAIが一次対応。アカウント開設から地域情報を扱うAIの構築、運用改善まで支援します。",
    items: [
      "LINE公式アカウント開設",
      "友だち登録の案内設計",
      "地域情報の配信",
      "防災・暮らしのお知らせ",
      "住まいの相談メニュー",
      "AI一次対応",
      "配信テーマの改善",
      "運用改善支援",
    ],
    href: "/services/line-ai",
    image: "/videos/line-ai.webp",
    imageWidth: 1280,
    imageHeight: 720,
    imageAlt: "暮らしの中で家族が笑顔で過ごす様子",
    imagePosition: "object-[center_28%]",
  },
];

const steps = [
  {
    title: "無料相談・ヒアリング",
    desc: "現状の業務と課題をお聞かせください。課題が明確でなくても構いません。",
  },
  {
    title: "課題整理・設計",
    desc: "効果と実現可能性を見ながら、最初に変える業務と進め方を設計します。",
  },
  {
    title: "導入・運用支援",
    desc: "現場で使える形に整え、実装と実運用を支援します。",
  },
  {
    title: "定着・改善",
    desc: "社員研修と振り返りで、現場に定着させ、継続的に改善します。",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Services"
        ghost="Services"
        image="/hero-realestate-clean.png"
        imagePosition="object-[30%_center]"
        title={["課題の分析から、", "成果の実現まで。"]}
        lead="不動産会社向けAI・IT導入支援とSNS集客支援として、業務効率化と集客を一気通貫で支援します。"
      />
      <Marquee />

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-base">
          <SlideReveal className="mb-12 lg:mb-16">
            <SectionHead en="Services" ja="サービス" />
          </SlideReveal>
        </div>
        <div className="container-base space-y-10 lg:space-y-16">
          {services.map((service) => (
            <Reveal key={service.title} delay={0.05} y={72}>
              <article
                className="group grid grid-cols-1 overflow-hidden rounded-card border border-border-base bg-white shadow-card transition-all duration-500 hover:-translate-y-2.5 hover:shadow-card-hover"
              >
                {/* Photo — fixed panel ratio matched to card 01 so all cards align */}
                <div className="relative overflow-hidden">
                  <div className="relative aspect-[1920/780] w-full">
                    <Parallax amount={44} className="absolute inset-0">
                      <div className="relative h-full w-full">
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 1200px"
                          className={`scale-[1.18] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.25] ${service.imagePosition}`}
                        />
                      </div>
                    </Parallax>
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/45 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[320%]" />
                    </div>
                    <Drift amount={42} className="absolute bottom-5 left-6">
                      <span className="font-display text-6xl font-semibold leading-none text-white/85">
                        {service.number}
                      </span>
                    </Drift>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <h2 className="mb-2 text-2xl font-bold text-navy sm:text-3xl">
                    <LineReveal>{service.title}</LineReveal>
                  </h2>
                  <Reveal delay={0.12} y={30}>
                    <p className="mb-4 text-sm font-medium text-emerald sm:text-base">{service.lead}</p>
                  </Reveal>
                  <Reveal delay={0.2} y={30}>
                    <p className="mb-7 text-sm leading-[1.9] text-text-gray">{service.body}</p>
                  </Reveal>

                  <div className="mb-9 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                    {service.items.map((item, idx) => (
                      <Reveal key={item} delay={0.28 + idx * 0.08} y={26}>
                        <span className="block rounded-lg bg-bg-light px-3 py-2 text-center text-xs font-medium text-navy transition-colors duration-300 hover:bg-emerald/15">
                          {item}
                        </span>
                      </Reveal>
                    ))}
                  </div>

                  <Reveal delay={0.85} y={24}>
                    <div>
                    <Link
                      href={service.href}
                      className="group/btn inline-flex items-center gap-3 rounded-full bg-navy py-3.5 pl-7 pr-5 text-sm font-medium text-white transition-all duration-300 hover:bg-navy-light"
                    >
                      詳しく見る
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover/btn:translate-x-1"
                      />
                    </Link>
                    </div>
                  </Reveal>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Flow */}
      <section className="section-padding relative overflow-hidden bg-bg-light">
        <div className="container-base relative">
          <h2 className="sr-only">支援の流れ</h2>
          <SlideReveal className="mb-12">
            <SectionHead en="Flow" ja="支援の流れ" />
          </SlideReveal>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12}>
                <div className="border-t-2 border-navy/10 pt-6">
                  <span className="font-display block text-4xl font-semibold text-emerald">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-2 mt-4 text-base font-bold text-navy">{step.title}</h3>
                  <p className="text-sm leading-[1.9] text-text-gray">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Response Demo */}
      <section className="section-padding relative overflow-hidden bg-white">
        <GhostText word="Demo" className="right-0 top-4 lg:top-0" />
        <div className="container-base relative">
          <Reveal>
            <SectionLabel>Response Demo</SectionLabel>
            <h2 className="mb-8 mt-2 text-3xl font-bold text-navy">反響対応デモ動画</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-card border border-border-base bg-black shadow-card">
              <video
                className="aspect-video w-full"
                controls
                playsInline
                preload="metadata"
                aria-label="不動産会社向け反響対応デモ動画"
              >
                <source src="/videos/ekusid-hero-demo-original.mp4" type="video/mp4" />
                お使いのブラウザは動画再生に対応していません。
              </video>
            </div>
            <div className="mt-8 max-w-3xl md:mt-10">
              <p className="text-lg font-bold leading-relaxed text-navy md:text-xl">
                問い合わせへの初動を、次の対応につなげる。
              </p>
              <p className="mt-3 text-sm leading-7 text-text-gray md:text-base md:leading-8">
                不動産会社に届く問い合わせ（反響）への対応を想定したデモ動画です。問い合わせ内容を整理し、返信や次の対応へつなげる流れを通じて、AIが初動対応を支援するイメージをご覧いただけます。実際の運用では、担当者が内容を確認しながら、各社の業務に合わせて活用方法を設計します。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
