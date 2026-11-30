import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import SectionLabel, { SectionHead } from "@/components/ui/SectionLabel";
import PageHero from "@/components/ui/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import { ClipReveal, Parallax, Reveal, SlideReveal } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: "AI・IT導入支援",
  description:
    "不動産会社の実務にAI・ITを組み込み、メール整理や書類作成などの定型業務を自動化。導入から研修・運用定着まで伴走します。",
  openGraph: {
    title: "AI・IT導入支援 | Ekusid",
    description: "不動産会社の実務にAI・ITを組み込み、メール整理や書類作成などの定型業務を自動化。導入から研修・運用定着まで伴走します。",
    url: "https://ekusid.com/services/dx-consulting",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const pains = [
  "問い合わせ返信や物件提案に時間がかかる",
  "募集図面・物件資料からの転記が多い",
  "初期費用概算や提案資料を毎回手作業で作っている",
  "業務が属人化し、担当者が休むと止まってしまう",
  "契約書類の下書きや情報整理に時間がかかる",
  "AI・ITを導入したいが、現場で使える形にできない",
];

const serviceItems = [
  {
    title: "業務フローの可視化・設計",
    body: "集客から問い合わせ、物件提案、申込、契約までの流れを整理し、AI・ITを組み込む優先順位を設計します。",
  },
  {
    title: "メール・書類の自動整理",
    body: "物件情報メールの自動振り分け、Driveへの保存とAIによる分類、金融機関向け書類の照合など、日々の情報整理を現場に合わせて自動化します。",
  },
  {
    title: "書類・文章の下書き作成",
    body: "重要事項説明書や賃貸借契約書等は、情報整理・転記・下書き作成を補助します。メール返信の下書き自動作成にも対応。内容の最終確認と判断は必ず人が行います。",
  },
  {
    title: "AI研修・運用定着",
    body: "使い方を教えるだけでなく、各社の業務に合わせた活用方法を設計。社員研修、マニュアル整備、導入後の改善まで伴走します。",
  },
];

const steps = [
  { label: "現場ヒアリング・課題の言語化", desc: "不動産業務の流れを確認し、時間・コスト・属人化の要因を整理します。" },
  { label: "AI活用設計・優先順位付け", desc: "効果と実現可能性を見ながら、最初に変える業務と運用方法を決めます。" },
  { label: "導入・研修・実装支援", desc: "現場で使える形に整え、社員研修と実運用を支援します。専門実装は提携先と連携します。" },
  { label: "運用定着・継続改善", desc: "利用状況と現場の声を確認し、業務に合う仕組みへ継続的に改善します。" },
];

const codexSupport = [
  { title: "現場の作業を、改善の仕組みへ", body: "業務の可視化、定型作業の自動化、資料・文章作成、情報整理。AIを活用し、日々の作業を見直すところから始めます。" },
  { title: "使い方から、実運用まで伴走", body: "AIの使い方を伝え、現場の業務に合わせて活用方法を設計。担当者が日々の仕事で使えるよう、研修と運用定着を支援します。" },
  { title: "不動産の現場理解を、改善に活かす", body: "不動産営業で培った現場理解をもとに、課題を具体的な言葉に整理。AIを使って検証・改善を重ね、業務に合う仕組みを共に育てます。" },
  { title: "専門パートナーと支える実装体制", body: "Ekusidが課題整理・設計・活用定着を担当。専門的な実装は提携IT企業・外部パートナーと連携し、実運用につなげます。" },
];

export default function DxConsultingPage() {
  return (
    <>
      <PageHero
        label="AI / IT Support"
        ghost="AI Support"
        image="/service-ai-photo.webp"
        title={["不動産業務に、", "AIを組み込む。"]}
        lead="不動産の現場理解をもとに、集客から契約までの業務へAI・ITを組み込み、導入から運用定着まで伴走します。"
      />

      {/* Pain points */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <Reveal>
            <SectionLabel>こんなお悩みはありませんか？</SectionLabel>
            <h2 className="mb-10 mt-2 text-3xl font-bold text-navy">
              多くの企業が抱える、業務の課題。
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-12">
            <Reveal className="lg:col-span-2">
              <div className="relative min-h-[240px] overflow-hidden rounded-card lg:h-full lg:min-h-[430px]">
                <Parallax amount={24} className="absolute inset-0">
                  <div className="relative -mt-[4%] h-[115%] w-full">
                    <Image
                      src="/dx-pains-photo.webp"
                      alt="書類とノートパソコンに向き合う不動産会社のスタッフ"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </Parallax>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 content-center gap-4 sm:grid-cols-2 lg:col-span-3">
              {pains.map((pain, i) => (
                <Reveal key={pain} delay={(i % 2) * 0.08} className="h-full">
                  <div className="flex h-full items-start gap-3 rounded-card border border-border-base bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald" />
                    <p className="text-sm font-medium leading-relaxed text-navy">{pain}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding relative overflow-hidden bg-white">
        <div className="container-base relative">
          <SlideReveal className="mb-8">
            <SectionHead en="Service" ja="提供サービス" />
          </SlideReveal>
          <Reveal>
            <h2 className="mb-10 text-2xl font-bold text-navy sm:text-3xl">業務効率化・コスト削減の支援</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {serviceItems.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.08} className="h-full">
                <div className="h-full rounded-card border border-border-base bg-bg-light p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                  <span className="text-xs font-bold tracking-widest text-emerald">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 mt-3 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="text-sm leading-[1.9] text-text-gray">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Photo band */}
      <div className="relative bg-white">
        <ClipReveal className="relative h-[300px] overflow-hidden lg:h-[400px]">
          <Parallax amount={32} className="absolute inset-0">
            <div className="relative -mt-[4%] h-[115%] w-full">
              <Image
                src="/dx-consulting-bg.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Parallax>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/85 via-navy/55 to-navy/15" />
          <div className="container-base relative flex h-full items-end pb-10 lg:items-center lg:pb-0">
            <p className="max-w-xl text-xl font-bold leading-relaxed text-white sm:text-2xl lg:text-3xl">
              現場の優先順位を整理し、
              <br />
              実行できる改善から共に進めます。
            </p>
          </div>
        </ClipReveal>
      </div>

      {/* AI-powered Support */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <Reveal>
            <SectionLabel>AI-powered Support</SectionLabel>
            <h2 className="mb-4 mt-2 text-3xl font-bold text-navy">AI活用型の伴走支援</h2>
            <p className="mb-10 max-w-2xl text-base leading-[1.9] text-text-gray">
              現場の課題を整理し、AIを活かして検証・改善。ツールの使い方だけでなく、業務に組み込み、成果が出るまで共に取り組みます。
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {codexSupport.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.08} className="h-full">
                <div className="h-full rounded-card border border-border-base bg-white p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                  <span className="text-xs font-bold tracking-widest text-emerald">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 mt-3 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="text-sm leading-[1.9] text-text-gray">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="section-padding relative overflow-hidden bg-white">
        <div className="container-base relative">
          <h2 className="sr-only">支援の流れ</h2>
          <SlideReveal className="mb-12">
            <SectionHead en="Flow" ja="支援の流れ" />
          </SlideReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="space-y-6 lg:col-span-3">
              {steps.map((step, i) => (
                <Reveal key={step.label} delay={i * 0.08}>
                  <div className="flex items-start gap-5 sm:gap-6">
                    <div className="font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                      {i + 1}
                    </div>
                    <div className="flex-1 rounded-card border border-border-base bg-bg-light p-6">
                      <p className="mb-1 text-base font-bold text-navy">{step.label}</p>
                      <p className="text-sm leading-[1.9] text-text-gray">{step.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="lg:col-span-2">
              <div className="relative min-h-[240px] overflow-hidden rounded-card lg:sticky lg:top-28 lg:h-[460px]">
                <Parallax amount={24} className="absolute inset-0">
                  <div className="relative -mt-[4%] h-[115%] w-full">
                    <Image
                      src="/dx-training-photo.webp"
                      alt="社員研修でAIツールの活用方法を学ぶ様子"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </Parallax>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
