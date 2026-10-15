import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import AboutHero from "@/components/sections/AboutHero";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, TrendingUp, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "会社概要",
  description:
    "株式会社Ekusidの会社概要。不動産会社向けCodex導入・活用コンサルティングを通じ、業務効率化と集客を支援します。",
  openGraph: {
    title: "会社概要 | Ekusid",
    description: "株式会社Ekusidの会社概要。不動産会社向けCodex導入・活用コンサルティングを通じ、業務効率化と集客を支援します。",
    url: "https://ekusid.com/about",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const companyInfo = [
  { label: "社名", value: "株式会社Ekusid（エクシード）" },
  { label: "代表取締役", value: "橘 大輔（Daisuke Tachibana）" },
  { label: "事業内容", value: "不動産会社向けCodex導入・活用コンサルティング" },
  { label: "所在地", value: "神奈川県横浜市中区日本大通7　合人社横浜日本大通7ビル4階　YBP内" },
  { label: "設立", value: "2026年10月23日" },
  { label: "資本金", value: "100万円" },
  { label: "対応エリア", value: "東京都・神奈川県を中心とした首都圏" },
  { label: "URL", value: "ekusid.com" },
];

const values = [
  {
    title: "Mission",
    body: "不動産会社の実務にCodex・AIを組み込み、業務効率化と集客・マーケティングを通じて持続的な成長を支援する。",
  },
  {
    title: "Vision",
    body: "不動産中小企業の「最もデジタルを味方にできるパートナー」として、業界変革を牽引する存在になる。",
  },
  {
    title: "Value",
    body: "共に進化する／誠実な伴走／成果へのコミット／シンプルな課題解決／継続的な改善思考。",
  },
];

const licenses = [
  "宅地建物取引士",
  "賃貸不動産経営管理士",
  "２級ファイナンシャルプランニング技能士",
];

const career = [
  {
    icon: TrendingUp,
    title: "入社1年目でトップセールス",
    body: "不動産賃貸仲介営業で、入社1年目に社内トップセールスを達成。顧客との対話を通じて培った営業力と現場理解を、業務改善・集客支援に活かしています。",
  },
  {
    icon: Award,
    title: "不動産3資格を保有",
    body: "宅地建物取引士・賃貸不動産経営管理士・２級FP技能士の3資格を取得。法律・管理・資産の各側面から不動産ビジネスを体系的に理解しています。",
  },
  {
    icon: Building2,
    title: "IT推進企業での現場体験",
    body: "IT化を積極的に推進する不動産企業でトップセールスとして勤務。自社でITの恩恵を実感しながら、業界全体の非効率さとのギャップを目の当たりにし、「IT×不動産」の掛け合わせの強みを現場から理解しました。",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <AboutHero />

      {/* Mission / Vision / Value */}
      <section className="py-20 bg-bg-light">
        <div className="container-base">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="bg-white rounded-card p-8 h-full border border-border-base">
                  <p className="text-emerald text-xs font-medium tracking-[0.15em] uppercase mb-4">
                    {v.title}
                  </p>
                  <p className="text-navy font-medium text-base leading-relaxed">{v.body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Company PR video */}
      <section id="company-pr" className="section-padding bg-white">
        <div className="container-base">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-8 sm:mb-10">
                <div className="flex justify-center mb-2">
                  <SectionLabel>Company PR</SectionLabel>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy mt-2">
                  会社紹介動画
                </h2>
                <p className="mt-4 text-text-gray text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
                  Ekusidが不動産会社向けに提供するCodex・AI導入支援を、音声付きの映像でご紹介します。業務効率化と集客支援を通じて、問い合わせから契約までの流れを整え、現場に定着する仕組みづくりを支援します。
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="overflow-hidden rounded-card border border-border-base bg-black shadow-card">
                <video
                  className="aspect-video w-full"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label="株式会社Ekusidの音声付き会社紹介動画"
                >
                  <source src="/videos/ekusid-pr.mp4" type="video/mp4" />
                  お使いのブラウザは動画再生に対応していません。
                </video>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Representative Profile */}
      <section className="section-padding bg-white">
        <div className="container-base">
          <AnimatedSection>
            <div className="flex justify-center mb-2">
              <SectionLabel>Representative</SectionLabel>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy text-center mt-2 mb-10 sm:mb-14">
              代表者プロフィール
            </h2>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            {/* Profile header */}
            <AnimatedSection delay={0.1}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 mb-10 sm:mb-12 p-6 sm:p-10 bg-bg-light rounded-card border border-border-base">
                <div className="relative shrink-0 w-32 h-32 overflow-hidden rounded-full bg-white">
                  <Image
                    src="/representative-profile-white.png"
                    alt="代表取締役 橘大輔"
                    width={2432}
                    height={3648}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-emerald text-xs font-medium tracking-[0.2em] uppercase mb-1">
                    Representative
                  </p>
                  <h3 className="text-2xl font-bold text-navy mb-0.5">橘 大輔</h3>
                  <p className="text-text-gray text-sm mb-5">Daisuke Tachibana — 代表取締役 / 株式会社Ekusid</p>
                  {/* License badges */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    {licenses.map((license) => (
                      <span
                        key={license}
                        title={license}
                        className="text-[11px] font-medium text-navy bg-navy/8 border border-navy/15 px-3 py-1 rounded-full"
                      >
                        {license}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Career highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {career.map((c, i) => {
                const Icon = c.icon;
                return (
                  <AnimatedSection key={c.title} delay={0.1 + i * 0.1}>
                    <div className="bg-bg-light rounded-card p-7 border border-border-base h-full">
                      <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center mb-5">
                        <Icon size={20} className="text-emerald" />
                      </div>
                      <h4 className="text-base font-bold text-navy mb-3 leading-snug">{c.title}</h4>
                      <p className="text-text-gray text-sm leading-relaxed">{c.body}</p>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="section-padding bg-bg-light">
        <div className="container-base max-w-3xl">
          <AnimatedSection>
            <SectionLabel>Company Info</SectionLabel>
            <h2 className="text-3xl font-bold text-navy mt-2 mb-10">会社情報</h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <table className="w-full table-fixed">
              <tbody>
                {companyInfo.map((row, i) => (
                  <tr
                    key={row.label}
                    className={`border-b border-border-base ${i === 0 ? "border-t" : ""}`}
                  >
                    <th className="text-left align-top py-4 sm:py-5 pr-4 sm:pr-8 text-text-gray text-xs sm:text-sm font-medium w-28 sm:w-36">
                      {row.label}
                    </th>
                    <td className="py-4 sm:py-5 text-navy text-sm font-medium break-words">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </AnimatedSection>
        </div>
      </section>

      {/* Representative Message */}
      <section className="section-padding bg-white">
        <div className="container-base">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <SectionLabel>Message</SectionLabel>
              <h2 className="text-3xl font-bold text-navy mt-2 mb-10">代表メッセージ</h2>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-bg-light rounded-card p-6 sm:p-10 lg:p-12 border border-border-base">
                <div className="space-y-5 text-text-gray text-base leading-[1.9] mb-10">
                  <p>
                    私がこの会社を立ち上げた背景には、不動産業界で感じた「もったいなさ」があります。
                  </p>
                  <p>
                    不動産テック企業で働く中で、優れたサービスや営業力を持ちながらも、アナログな作業や属人化した業務によって、本来注力すべき仕事に時間を使えていない中小不動産会社を数多く見てきました。
                  </p>
                  <p>
                    一方で、ITツールは導入するだけでは業務は変わりません。「どの業務を変えるべきか」「何を導入すべきか」「どうすれば現場に定着するのか」。不動産の現場とITの両方を知っているからこそ、企業ごとに本当に必要な仕組みを考え、実行まで支援できると考えています。
                  </p>
                  <p>
                    <strong>ITは手段です。目的は、企業が本来の仕事に集中し、成長できる環境をつくること。</strong>
                  </p>
                  <p>
                    その想いから、2026年にEkusidを創業しました。Codex・AIによる業務効率化と集客・マーケティングを一気通貫で支援し、提案だけで終わるのではなく、実行・社員研修・運用定着まで伴走します。
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-8 border-t border-border-base">
                  <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">橘</span>
                  </div>
                  <div>
                    <p className="text-navy font-bold text-base">橘 大輔</p>
                    <p className="text-text-gray text-sm">代表取締役 / 株式会社Ekusid</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy text-center">
        <div className="container-base">
          <AnimatedSection>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              まずはお気軽にご相談ください。
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 hover:-translate-y-0.5 group"
            >
              無料相談はこちら
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
