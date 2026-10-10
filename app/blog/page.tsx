import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import BlogArticleImage from "@/components/ui/BlogArticleImage";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "ブログ",
  description:
    "DX・業務改善・Webマーケティング・不動産×ITに関するお役立ち情報を発信しています。",
  openGraph: {
    title: "ブログ | Ekusid",
    description: "DX・業務改善・Webマーケティング・不動産×ITに関するお役立ち情報を発信しています。",
    url: "https://ekusid.com/blog",
    images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社Ekusid",
  },
};

const categories = ["すべて", "DX・業務改善", "Webマーケティング", "不動産×IT"];

const posts = [
  {
    category: "DX・業務改善",
    title: "不動産会社がDXを始めるときに最初にやるべき3つのこと",
    excerpt:
      "「DXを進めたい」と思っても、何から手をつければいいか分からない方がほとんどです。本記事では、不動産会社がDXを進める際の実践的な第一歩を解説します。",
    date: "2026-06-20",
    readTime: "5分",
    slug: "real-estate-dx-first-steps",
  },
  {
    category: "Webマーケティング",
    title: "AIO対策とは？AI検索時代にWebサイトが選ばれるために必要なこと",
    excerpt:
      "ChatGPTやPerplexityなどのAI検索が普及する中、従来のSEOだけでは不十分になってきています。AIO（AI Optimization）の基本と実践方法を解説します。",
    date: "2026-06-10",
    readTime: "7分",
    slug: "what-is-aio",
  },
  {
    category: "不動産×IT",
    title: "不動産業務の属人化を解消するクラウドツール活用法",
    excerpt:
      "「担当者が休むと業務が止まる」「ノウハウが引き継げない」——こうした属人化の問題は、適切なクラウドツールの導入で大きく改善できます。",
    date: "2026-05-28",
    readTime: "6分",
    slug: "cloud-tools-for-real-estate",
  },
  {
    category: "Webマーケティング",
    title: "AIを活用した問い合わせ対応を業務に組み込む方法",
    excerpt:
      "問い合わせ前の疑問をAIで受け止め、顧客対応の効率化とWeb改善につなげる考え方を解説します。",
    date: "2026-05-15",
    readTime: "8分",
    slug: "ai-consultation-page-effects",
  },
  {
    category: "DX・業務改善",
    title: "IT導入補助金2026：中小企業が活用できる補助金の最新情報",
    excerpt:
      "DX推進に活用できるIT導入補助金の最新情報をまとめました。申請スケジュールや対象ツール、採択のポイントを分かりやすく解説します。",
    date: "2026-05-01",
    readTime: "5分",
    slug: "it-subsidy-2026",
  },
  {
    category: "不動産×IT",
    title: "不動産会社のWebサイトで問い合わせを増やす導線設計の基本",
    excerpt:
      "不動産会社のWebサイトは「物件情報を載せるだけ」になっていませんか？問い合わせにつながる導線設計のポイントをUI/UXの観点から解説します。",
    date: "2026-04-18",
    readTime: "6分",
    slug: "real-estate-website-cta-design",
  },
];

export default function BlogPage({ searchParams }: { searchParams: { category?: string | string[] } }) {
  const requestedCategory = searchParams.category;
  const selectedCategory = typeof requestedCategory === "string" && categories.includes(requestedCategory)
    ? requestedCategory
    : "すべて";
  const filteredPosts = selectedCategory === "すべて"
    ? posts
    : posts.filter((post) => post.category === selectedCategory);
  return (
    <>
      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 bg-white">
        <div className="container-base">
          <AnimatedSection>
            <SectionLabel>Blog</SectionLabel>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight mt-2">
              お役立ち情報
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-text-gray text-lg leading-relaxed mt-4 max-w-xl">
              DX・業務改善・Webマーケティング・不動産×ITに関する
              実践的な情報を発信しています。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category Filter */}
      <section className="pb-4 bg-white sticky top-16 lg:top-20 z-40 border-b border-border-base">
        <div className="container-base">
          <nav aria-label="ブログのカテゴリ" className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={cat === "すべて" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
                scroll={false}
                aria-current={selectedCategory === cat ? "page" : undefined}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald focus-visible:outline-offset-2 ${
                  selectedCategory === cat
                    ? "bg-navy text-white"
                    : "bg-bg-light text-text-gray hover:bg-navy/5 hover:text-navy"
                }`}
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <p role="status" className="text-text-gray text-sm mb-6">{selectedCategory}：{filteredPosts.length}件の記事</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col bg-white rounded-card border border-border-base hover:border-emerald hover:shadow-card-hover transition-all duration-300 overflow-hidden h-full"
                >
                  <BlogArticleImage slug={post.slug} />

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-navy font-bold text-base leading-snug mb-3 group-hover:text-emerald transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-text-gray text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-border-base">
                      <div className="flex items-center gap-3 text-xs text-text-gray">
                        <span>{post.date}</span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>
                      <ArrowRight
                        size={14}
                        className="text-emerald opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Coming Soon note */}
          <AnimatedSection delay={0.3}>
            <p className="text-center text-text-gray text-sm mt-12">
              新しい記事を定期的に更新していきます。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white text-center">
        <div className="container-base">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-navy mb-4">
              DXやWebのことでお困りですか？
            </h2>
            <p className="text-text-gray mb-8">
              まずはお気軽にご相談ください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white text-sm font-medium rounded-btn hover:bg-navy-light transition-all duration-300 hover:-translate-y-0.5 group"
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
