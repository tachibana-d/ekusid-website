import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Globe } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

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
    icon: BarChart3,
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
    color: "bg-navy",
  },
  {
    icon: Globe,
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
    color: "bg-emerald",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Services</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight mt-2 max-w-2xl">
              課題の分析から、
              <br />
              成果の実現まで。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-text-gray text-lg leading-relaxed mt-6 max-w-xl">
              不動産会社向けAI・IT導入支援とSNS集客支援として、
              業務効率化と集客を一気通貫で支援します。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      <section className="pb-32 bg-white">
        <div className="container-base space-y-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={service.title} delay={i * 0.1}>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-card border border-border-base overflow-hidden hover:shadow-card-hover transition-shadow duration-300">
                  {/* Left accent panel */}
                  <div className={`${service.color} lg:col-span-1 p-6 sm:p-8 flex flex-col justify-between min-h-[160px] sm:min-h-[200px] lg:min-h-auto`}>
                    <span className="text-white/30 text-4xl font-bold">{service.number}</span>
                    <Icon size={32} className="text-white/80" />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-4 p-6 sm:p-8 lg:p-10 bg-white">
                    <h2 className="text-xl sm:text-2xl font-bold text-navy mb-2">{service.title}</h2>
                    <p className="text-emerald text-sm font-medium mb-4">{service.lead}</p>
                    <p className="text-text-gray text-sm leading-relaxed mb-6">{service.body}</p>

                    <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
                      {service.items.map((item) => (
                        <span
                          key={item}
                          className="bg-bg-light text-navy text-xs font-medium px-3 py-2 rounded-lg text-center"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 group"
                    >
                      詳しく見る
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Response Demo</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-8">反響対応デモ動画</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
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
            <div className="mt-8 md:mt-10 max-w-3xl">
              <p className="text-lg md:text-xl font-bold text-navy leading-relaxed">
                問い合わせへの初動を、次の対応につなげる。
              </p>
              <p className="mt-3 text-sm md:text-base text-text-gray leading-7 md:leading-8">
                不動産会社に届く問い合わせ（反響）への対応を想定したデモ動画です。問い合わせ内容を整理し、返信や次の対応へつなげる流れを通じて、AIが初動対応を支援するイメージをご覧いただけます。実際の運用では、担当者が内容を確認しながら、各社の業務に合わせて活用方法を設計します。
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
