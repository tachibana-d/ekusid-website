import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import BlogArticleImage from "@/components/ui/BlogArticleImage";
import { posts as allPosts, type Post } from "@/lib/blog-posts";
import PageHero from "@/components/ui/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import { Reveal } from "@/components/ui/Motion";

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

// The index reads the shared article data (lib/blog-posts.ts), newest first,
// so publishing an article automatically lists it here.
const posts: Post[] = [...allPosts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

function PostMeta({ post, className = "" }: { post: Post; className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-xs text-text-gray ${className}`}>
      <span>{post.date}</span>
      <span className="flex items-center gap-1">
        <Clock size={12} />
        {post.readTime}
      </span>
    </div>
  );
}

export default function BlogPage({ searchParams }: { searchParams: { category?: string | string[] } }) {
  const requestedCategory = searchParams.category;
  const selectedCategory = typeof requestedCategory === "string" && categories.includes(requestedCategory)
    ? requestedCategory
    : "すべて";
  const filteredPosts = selectedCategory === "すべて"
    ? posts
    : posts.filter((post) => post.category === selectedCategory);
  const featured = selectedCategory === "すべて" ? filteredPosts[0] : undefined;
  const gridPosts = featured ? filteredPosts.slice(1) : filteredPosts;
  return (
    <>
      <PageHero
        compact
        label="Blog"
        ghost="Blog"
        image="/hero-bg.webp"
        title={["お役立ち情報"]}
        lead="DX・業務改善・Webマーケティング・不動産×ITに関する実践的な情報を発信しています。"
      />

      {/* Category Filter */}
      <section className="sticky top-16 z-40 border-b border-border-base bg-white pb-4 pt-4 lg:top-20">
        <div className="container-base">
          <nav aria-label="ブログのカテゴリ" className="scrollbar-hide flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={cat === "すべて" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
                scroll={false}
                aria-current={selectedCategory === cat ? "page" : undefined}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald focus-visible:outline-offset-2 ${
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

      {/* Posts */}
      <section className="section-padding bg-bg-light">
        <div className="container-base">
          <p role="status" className="mb-6 text-sm text-text-gray">{selectedCategory}：{filteredPosts.length}件の記事</p>

          {/* Featured (latest) article */}
          {featured && (
            <Reveal className="mb-8">
              <Link
                href={`/${featured.slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-card border border-border-base bg-white transition-all duration-300 hover:border-emerald hover:shadow-card-hover lg:grid-cols-5"
              >
                <div className="overflow-hidden lg:col-span-2">
                  <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <BlogArticleImage slug={featured.slug} />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-3">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-display rounded-full bg-navy px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
                      Latest
                    </span>
                    <span className="text-xs font-medium text-emerald">{featured.category}</span>
                  </div>
                  <h2 className="mb-3 text-xl font-bold leading-snug text-navy transition-colors group-hover:text-emerald sm:text-2xl lg:text-[28px]">
                    {featured.title}
                  </h2>
                  <p className="mb-6 text-sm leading-[1.9] text-text-gray line-clamp-3">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between border-t border-border-base pt-4">
                    <PostMeta post={featured} />
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald">
                      記事を読む
                      <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  href={`/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-border-base bg-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald hover:shadow-card-hover"
                >
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <BlogArticleImage slug={post.slug} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 text-xs font-medium text-emerald">{post.category}</span>
                    <h2 className="mb-3 text-base font-bold leading-snug text-navy transition-colors line-clamp-2 group-hover:text-emerald">
                      {post.title}
                    </h2>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-text-gray line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-border-base pt-4">
                      <PostMeta post={post} />
                      <ArrowRight
                        size={14}
                        className="text-emerald opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Coming Soon note */}
          <Reveal delay={0.2}>
            <p className="mt-12 text-center text-sm text-text-gray">
              新しい記事を定期的に更新していきます。
            </p>
          </Reveal>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
