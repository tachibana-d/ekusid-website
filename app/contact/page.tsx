import type { Metadata } from "next";
import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import ContactForm from "@/components/forms/ContactForm";
import LineButton from "@/components/ui/LineButton";
import { Clock, CheckCircle2, ArrowRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "株式会社EkusidへのAI・IT導入支援、業務効率化、SNS集客支援に関するお問い合わせはこちら。まずは30分の無料相談から。",
  openGraph: {
    title: "お問い合わせ | Ekusid",
    description: "株式会社EkusidへのAI・IT導入支援、業務効率化、SNS集客支援に関するお問い合わせはこちら。まずは30分の無料相談から。",
    url: "https://ekusid.com/contact",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const freeConsultPoints = [
  "現状の課題をヒアリングします",
  "具体的な改善案をその場でご提案",
  "費用・進め方の目安をお伝えします",
  "契約・営業一切なし、完全無料",
];

const faqs = [
  {
    question: "ITに詳しくなくても相談できますか？",
    answer: "はい。専門用語を前提にせず、現在の業務の流れやお困りごとをお聞きしながら、必要な改善方法を一緒に整理します。",
  },
  {
    question: "どのような不動産会社が対象ですか？",
    answer: "規模や業態を問わず、業務効率化や集客、問い合わせ対応に課題を感じている不動産会社が対象です。まずは現状をお聞かせください。",
  },
  {
    question: "契約書や重要事項説明書をAIが自動作成しますか？",
    answer: "AIによる完全自動作成ではありません。情報整理・転記・下書き作成を補助し、最終的な確認と判断は必ず人が行う前提で支援します。",
  },
  {
    question: "最初にどの業務から改善できますか？",
    answer: "問い合わせ返信、物件提案、初期費用概算、資料作成など、頻度が高く効果を確認しやすい業務から始めることができます。",
  },
  {
    question: "相談だけでも大丈夫ですか？",
    answer: "もちろんです。課題がまだ明確でない段階でも構いません。現状を整理し、必要な取り組みや進め方の目安をお伝えします。",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Contact</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight mt-2">
              お問い合わせ
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-text-gray text-lg leading-relaxed mt-6 max-w-xl">
              課題が明確でなくても構いません。
              <br />
              現状をお聞かせいただくことから始めます。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Free Consultation CTA */}
      <section className="pb-10 bg-white">
        <div className="container-base max-w-2xl">
          <AnimatedSection>
            <div className="relative rounded-card border-2 border-emerald bg-emerald/5 p-6 sm:p-8 lg:p-10 overflow-hidden">
              {/* Badge */}
              <span className="absolute top-5 right-5 text-[10px] font-bold text-white bg-emerald px-3 py-1 rounded-full tracking-wider uppercase">
                無料
              </span>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald/15 flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-emerald" />
                </div>
                <div>
                  <p className="text-emerald text-xs font-medium tracking-widest uppercase">
                    Recommended
                  </p>
                  <h2 className="text-xl font-bold text-navy">まずは30分・無料相談</h2>
                </div>
              </div>

              <p className="text-text-gray text-sm leading-relaxed mb-6">
                「何から始めればいいかわからない」「本当に改善できるか不安」——そんな方こそ、まず話してみてください。
                代表の橘が直接お話をお伺いし、現状に合った具体的なアドバイスをその場でお伝えします。
              </p>

              <ul className="space-y-2.5 mb-8">
                {freeConsultPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-navy">
                    <CheckCircle2 size={16} className="text-emerald shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              {/* Email address display */}
              <div className="flex flex-wrap items-center gap-3 mb-5 p-4 bg-white rounded-xl border border-emerald/30">
                <Mail size={16} className="text-emerald shrink-0" />
                <span className="text-navy font-medium text-sm select-all break-all">
                  tachibana_d@ekusid.com
                </span>
                <span className="text-text-gray text-xs sm:ml-auto">相談窓口</span>
              </div>

              <p className="text-text-gray text-xs leading-relaxed mb-5">
                件名に「<span className="font-medium text-navy">30分無料相談希望</span>」とご記入の上、
                お名前・会社名・ご希望の日時候補（2〜3つ）をお送りください。
                <br />
                通常2営業日以内にご返信いたします。
              </p>

              <a
                href="mailto:tachibana_d@ekusid.com?subject=30分無料相談のご希望&body=お名前：%0A会社名：%0Aご相談内容：%0Aご希望の日時（候補を2〜3つ）："
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 hover:-translate-y-0.5 hover:shadow-btn group"
              >
                メールアプリで申し込む
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex flex-wrap items-center gap-4 mt-7 pt-7 border-t border-emerald/20">
                <LineButton className="!py-3.5" />
                <p className="text-text-gray text-xs leading-relaxed">
                  LINEの方が手軽な方はこちら。
                  <br />
                  友だち追加後、トークでそのまま相談できます。
                </p>
                <div className="shrink-0 rounded-xl border border-emerald/30 bg-white p-2 sm:ml-auto">
                  <Image
                    src="/line-qr.png"
                    alt="株式会社Ekusid 公式LINE 友だち追加用QRコード"
                    width={96}
                    height={96}
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-bg-light">
        <div className="container-base max-w-2xl">
          <AnimatedSection>
            <div className="text-center mb-10">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy leading-tight tracking-tight mt-2">
                よくあるご質問
              </h2>
              <p className="text-text-gray text-sm leading-relaxed mt-4">
                ご相談前に気になる点をご確認いただけます。
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="group bg-white rounded-card border border-border-base">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-navy [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span className="text-emerald text-xl leading-none transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="border-t border-border-base px-5 py-4 text-sm leading-relaxed text-text-gray">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Divider */}
      <div className="container-base max-w-2xl pb-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-px bg-border-base" />
          <span className="text-text-gray text-xs tracking-widest">または詳細をフォームで送る</span>
          <div className="flex-1 h-px bg-border-base" />
        </div>
      </div>

      {/* Form */}
      <section className="pt-6 pb-32 bg-white">
        <div className="container-base max-w-2xl">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
