import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedHeroImage from "@/components/ui/AnimatedHeroImage";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import Link from "next/link";
import { ArrowRight, Award, TrendingUp, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "会社概要",
  description:
    "株式会社Ekusidの会社概要。代表 橘大輔が率いる、不動産業界の知見とITを融合したDXパートナー。",
  openGraph: {
    title: "会社概要 | Ekusid",
    description: "株式会社Ekusidの会社概要。代表 橘大輔が率いる、不動産業界の知見とITを融合したDXパートナー。",
    url: "https://ekusid.co.jp/about",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "株式会社Ekusid" }],
  },
};

const companyInfo = [
  { label: "社名", value: "株式会社Ekusid" },
  { label: "代表取締役", value: "橘 大輔（Daisuke Tachibana）" },
  { label: "事業内容", value: "DXコンサルティング、Webマーケティング" },
  { label: "所在地", value: "（準備中）" },
  { label: "設立", value: "（準備中）" },
  { label: "URL", value: "ekusid.co.jp" },
];

const values = [
  {
    title: "Mission",
    body: "不動産に、ITという新しい価値を。業界の課題をテクノロジーで解決し、企業の成長を支援します。",
  },
  {
    title: "Vision",
    body: "IT×不動産のDXパートナーとして、業界に新しいスタンダードを生み出します。",
  },
  {
    title: "Value",
    body: "成果へのコミット。伴走型の支援。誠実な提案。お客様の事業成長を最優先に考えます。",
  },
];

const licenses = [
  { name: "宅地建物取引士", abbr: "宅建士" },
  { name: "賃貸不動産経営管理士", abbr: "賃管士" },
  { name: "２級ファイナンシャルプランニング技能士", abbr: "2級FP技能士" },
];

const career = [
  {
    icon: TrendingUp,
    title: "入社1年目でトップセールス",
    body: "不動産仲介営業として入社直後から現場の最前線に立ち、1年目にして社内トップセールスを達成。顧客との対話を通じて、不動産業務の現場課題を深く理解しました。",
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
      <section className="relative overflow-hidden min-h-[560px] lg:min-h-[640px] flex items-end bg-white">
        {/* Background image */}
        <div className="absolute inset-0">
          <AnimatedHeroImage src="/about-bg-new.png" />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent" />
        </div>

        {/* Text content */}
        <div className="relative z-10 container-base pb-16 pt-40">
          <AnimatedSection>
            <SectionLabel>About Ekusid</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight mt-3 max-w-xl">
              ITで、企業を
              <br />
              進化させる。
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-text-gray text-lg leading-relaxed mt-6 max-w-md">
              不動産業界の現場を知るプロが、
              <br />
              テクノロジーで課題を解決します。
            </p>
          </AnimatedSection>
        </div>
      </section>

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

      {/* Representative Profile */}
      <section className="section-padding bg-white">
        <div className="container-base">
          <AnimatedSection>
            <div className="flex justify-center mb-2">
              <SectionLabel>Representative</SectionLabel>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy text-center mt-2 mb-14">
              代表者プロフィール
            </h2>
          </AnimatedSection>

          <div className="max-w-4xl mx-auto">
            {/* Profile header */}
            <AnimatedSection delay={0.1}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 mb-12 p-10 bg-bg-light rounded-card border border-border-base">
                <div className="shrink-0 w-24 h-24 rounded-full bg-navy flex items-center justify-center">
                  <span className="text-white font-bold text-3xl">橘</span>
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-emerald text-xs font-medium tracking-[0.2em] uppercase mb-1">
                    Representative
                  </p>
                  <h3 className="text-2xl font-bold text-navy mb-0.5">橘 大輔</h3>
                  <p className="text-text-gray text-sm mb-5">Daisuke Tachibana — 代表取締役 / 株式会社Ekusid</p>
                  {/* License badges */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    {licenses.map((l) => (
                      <span
                        key={l.name}
                        title={l.name}
                        className="text-[11px] font-medium text-navy bg-navy/8 border border-navy/15 px-3 py-1 rounded-full"
                      >
                        {l.abbr}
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
            <table className="w-full">
              <tbody>
                {companyInfo.map((row, i) => (
                  <tr
                    key={row.label}
                    className={`border-b border-border-base ${i === 0 ? "border-t" : ""}`}
                  >
                    <th className="text-left py-5 pr-8 text-text-gray text-sm font-medium w-36 shrink-0">
                      {row.label}
                    </th>
                    <td className="py-5 text-navy text-sm font-medium">{row.value}</td>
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
              <div className="bg-bg-light rounded-card p-10 lg:p-12 border border-border-base">
                <div className="space-y-5 text-text-gray text-base leading-[1.9] mb-10">
                  <p>
                    私がこの会社を立ち上げた背景には、不動産業界で感じた「もったいなさ」があります。
                  </p>
                  <p>
                    IT化を促進している不動産企業でトップセールスとして働く中で、
                    業界全体の現状が見えてきました。優秀なビジネスを持ちながらも、
                    アナログな作業や属人化した業務によって、本来使うべき時間が失われている企業がたくさんあります。
                  </p>
                  <p>
                    自社でITの恩恵を実感していたからこそ、「これが当たり前になれば、
                    不動産業界はもっと良くなる」という確信がありました。
                    「どの業務を効率化すべきか」「どんなITが現場に合うか」——
                    現場を知っているからこそ、的外れな提案をしない自信があります。
                  </p>
                  <p>
                    ITは手段です。目的は、企業が成長すること。
                    Ekusidは、業界を理解したパートナーとして、お客様の事業成長に本当に必要なITの使い方を共に考えます。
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
              お問い合わせはこちら
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
