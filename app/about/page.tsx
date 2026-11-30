import type { Metadata } from "next";
import SectionLabel, { SectionHead } from "@/components/ui/SectionLabel";
import PageHero, { GhostText } from "@/components/ui/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import { Parallax, Reveal, SlideReveal } from "@/components/ui/Motion";
import Image from "next/image";
import { Award, TrendingUp, Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "会社概要",
  description:
    "株式会社Ekusidの会社概要。不動産会社向けAI・IT導入支援とSNS集客支援を通じ、業務効率化と集客を支援します。",
  openGraph: {
    title: "会社概要 | Ekusid",
    description: "株式会社Ekusidの会社概要。不動産会社向けAI・IT導入支援とSNS集客支援を通じ、業務効率化と集客を支援します。",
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
  { label: "事業内容", value: "不動産会社向けAI・IT導入支援、SNS集客支援" },
  { label: "所在地", value: "神奈川県横浜市中区日本大通7　合人社横浜日本大通7ビル4階　YBP内" },
  { label: "設立", value: "2026年10月23日" },
  { label: "資本金", value: "100万円" },
  { label: "対応エリア", value: "東京都・神奈川県を中心とした首都圏" },
  { label: "URL", value: "ekusid.com" },
];

const values = [
  {
    title: "Mission",
    body: "不動産会社の実務にAI・ITを組み込み、業務効率化とSNS集客を通じて持続的な成長を支援する。",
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
      <PageHero
        label="About Ekusid"
        ghost="About"
        image="/about-photo.webp"
        title={["ITで、企業を", "進化させる。"]}
        lead="不動産業界の現場を知るプロが、テクノロジーで課題を解決します。"
      />

      {/* Mission / Vision / Value */}
      <section className="section-padding relative overflow-hidden bg-bg-light">
        <GhostText word="Values" className="right-0 top-4 lg:top-0" />
        <div className="container-base relative">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1} className="h-full">
                <div className="h-full rounded-card border border-border-base bg-white p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                  <p className="font-display mb-4 text-xs font-medium uppercase tracking-[0.15em] text-emerald">
                    {v.title}
                  </p>
                  <p className="text-base font-medium leading-[1.9] text-navy">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company PR video */}
      <section id="company-pr" className="section-padding relative overflow-hidden bg-white">
        <GhostText word="Company" className="right-0 top-4 lg:top-0" />
        <div className="container-base relative">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <div className="mb-8 text-center sm:mb-10">
                <div className="mb-2 flex justify-center">
                  <SectionLabel>Company PR</SectionLabel>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
                  会社紹介動画
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-[1.9] text-text-gray sm:text-base">
                  EkusidのAI・IT導入支援を、音声付きの映像でご紹介します。問い合わせから契約までの流れを整え、現場に定着する仕組みづくりを支援します。
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Representative Profile */}
      <section className="section-padding relative overflow-hidden bg-bg-light">
        <div className="container-base relative">
          <div className="mx-auto max-w-4xl">
            <h2 className="sr-only">代表者プロフィール</h2>
            <SlideReveal className="mb-10 sm:mb-14">
              <SectionHead en="Profile" ja="代表者プロフィール" />
            </SlideReveal>
          </div>

          <div className="mx-auto max-w-4xl">
            {/* Profile header */}
            <Reveal delay={0.1}>
              <div className="mb-10 flex flex-col items-center gap-6 rounded-card border border-border-base bg-white p-6 sm:mb-12 sm:flex-row sm:items-start sm:gap-8 sm:p-10">
                <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full bg-bg-light">
                  <Image
                    src="/representative-profile-white.png"
                    alt="代表取締役 橘大輔"
                    width={2432}
                    height={3648}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald">
                    Representative
                  </p>
                  <h3 className="mb-0.5 text-2xl font-bold text-navy">橘 大輔</h3>
                  <p className="mb-5 text-sm text-text-gray">Daisuke Tachibana — 代表取締役 / 株式会社Ekusid</p>
                  {/* License badges */}
                  <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                    {licenses.map((license) => (
                      <span
                        key={license}
                        title={license}
                        className="rounded-full border border-navy/15 bg-navy/5 px-3 py-1 text-[11px] font-medium text-navy"
                      >
                        {license}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Career highlights */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {career.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.title} delay={0.1 + i * 0.1} className="h-full">
                    <div className="h-full rounded-card border border-border-base bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover">
                      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10">
                        <Icon size={20} className="text-emerald" />
                      </div>
                      <h4 className="mb-3 text-base font-bold leading-snug text-navy">{c.title}</h4>
                      <p className="text-sm leading-[1.9] text-text-gray">{c.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="section-padding bg-white">
        <div className="container-base max-w-3xl">
          <h2 className="sr-only">会社情報</h2>
          <SlideReveal className="mb-10">
            <SectionHead en="Company" ja="会社情報" />
          </SlideReveal>

          <Reveal delay={0.1}>
            <table className="w-full table-fixed">
              <tbody>
                {companyInfo.map((row, i) => (
                  <tr
                    key={row.label}
                    className={`border-b border-border-base ${i === 0 ? "border-t" : ""}`}
                  >
                    <th className="w-28 py-4 pr-4 text-left align-top text-xs font-medium text-text-gray sm:w-36 sm:py-5 sm:pr-8 sm:text-sm">
                      {row.label}
                    </th>
                    <td className="break-words py-4 text-sm font-medium text-navy sm:py-5">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Representative Message */}
      <section className="section-padding relative overflow-hidden bg-bg-light">
        <div className="container-base relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
            <div className="lg:col-span-3">
              <Reveal>
                <SectionLabel>Message</SectionLabel>
                <h2 className="mb-10 mt-2 text-3xl font-bold text-navy">代表メッセージ</h2>
              </Reveal>

              <Reveal delay={0.1}>
              <div className="rounded-card border border-border-base bg-white p-6 sm:p-10 lg:p-12">
                <div className="mb-10 space-y-5 text-base leading-[1.9] text-text-gray">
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
                    <strong className="text-navy">ITは手段です。目的は、企業が本来の仕事に集中し、成長できる環境をつくること。</strong>
                  </p>
                  <p>
                    その想いから、2026年にEkusidを創業しました。AI・ITによる業務効率化とSNS集客を一気通貫で支援し、提案だけで終わるのではなく、実行・社員研修・運用定着まで伴走します。
                  </p>
                </div>

                <div className="flex items-center gap-4 border-t border-border-base pt-8">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy">
                    <span className="text-sm font-bold text-white">橘</span>
                  </div>
                  <div>
                    <p className="text-base font-bold text-navy">橘 大輔</p>
                    <p className="text-sm text-text-gray">代表取締役 / 株式会社Ekusid</p>
                  </div>
                </div>
              </div>
              </Reveal>
            </div>

            <Reveal className="lg:col-span-2">
              <div className="relative min-h-[240px] overflow-hidden rounded-card lg:sticky lg:top-28 lg:h-[480px]">
                <Parallax amount={24} className="absolute inset-0">
                  <div className="relative -mt-[4%] h-[115%] w-full">
                    <Image
                      src="/about-meeting-photo.webp"
                      alt="クライアントとの打ち合わせの様子"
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
