import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ArrowRight } from "lucide-react";
import { getPostBySlug, getAllSlugs, posts } from "@/lib/blog-posts";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import BlogArticleImage from "@/components/ui/BlogArticleImage";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "記事が見つかりません" };
  const url = `https://ekusid.com/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "ja_JP",
      siteName: "株式会社Ekusid",
      title: `${post.title} | Ekusid`,
      description: post.excerpt,
      url,
      images: [{ url: "/ogp-ekusid-v2-1200x630.png", width: 1200, height: 630, alt: "株式会社Ekusid" }],
    },
  };
}

const categoryColors: Record<string, string> = {
  "DX・業務改善": "bg-navy/5 text-navy",
  "Webマーケティング": "bg-emerald/10 text-emerald",
  "不動産×IT": "bg-amber-50 text-amber-700",
};

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const related = posts.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  ).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-12 bg-white">
        <div className="container-base max-w-3xl">
          <AnimatedSection>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-text-gray hover:text-navy transition-colors mb-8"
            >
              <ArrowLeft size={14} />
              ブログ一覧に戻る
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <span
              className={`inline-block text-xs font-medium px-3 py-1.5 rounded-full mb-4 ${
                categoryColors[post.category] ?? "bg-bg-light text-navy"
              }`}
            >
              {post.category}
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="text-3xl lg:text-4xl font-bold text-navy leading-snug tracking-tight mb-6">
              {post.title}
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="flex items-center gap-4 text-sm text-text-gray pb-8 border-b border-border-base">
              <span>{post.date}</span>
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {post.readTime}で読める
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Article body */}
      <section className="pb-20 bg-white">
        <div className="container-base max-w-3xl">
          <BlogArticleImage slug={post.slug} detail />
          <AnimatedSection delay={0.2}>
            {/* Lead paragraph */}
            <p className="text-text-gray text-lg leading-[1.9] mb-10 pb-10 border-b border-border-base font-medium">
              {post.excerpt}
            </p>

            <div className="space-y-10">
              {post.content.map((section, i) => (
                <div key={i}>
                  {section.heading && (
                    <h2 className="text-xl font-bold text-navy mb-4 pb-3 border-b-2 border-emerald/30">
                      {section.heading}
                    </h2>
                  )}
                  <p className="text-text-gray leading-[1.95] text-base">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Author */}
          <AnimatedSection delay={0.1}>
            <div className="mt-16 pt-10 border-t border-border-base flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm">橘</span>
              </div>
              <div>
                <p className="text-navy font-bold text-sm">橘 大輔</p>
                <p className="text-text-gray text-xs mt-0.5">
                  代表取締役 / 株式会社Ekusid｜宅地建物取引士・賃貸不動産経営管理士・2級FP技能士
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-bg-light">
          <div className="container-base max-w-3xl">
            <AnimatedSection>
              <h2 className="text-lg font-bold text-navy mb-6">関連記事</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    className="group bg-white rounded-card p-6 border border-border-base hover:border-emerald hover:shadow-card-hover transition-all duration-300"
                  >
                    <span
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
                        categoryColors[p.category] ?? "bg-bg-light text-navy"
                      }`}
                    >
                      {p.category}
                    </span>
                    <h3 className="text-navy font-bold text-sm leading-snug mt-3 group-hover:text-emerald transition-colors line-clamp-2">
                      {p.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-navy text-center">
        <div className="container-base">
          <AnimatedSection>
            <p className="text-emerald text-xs font-medium tracking-widest uppercase mb-4">Contact</p>
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              この記事について相談したい方へ
            </h2>
            <p className="text-white/60 text-sm mb-8">
              まずは30分・無料でお話しします。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald text-white text-sm font-medium rounded-btn hover:bg-emerald-light transition-all duration-300 hover:-translate-y-0.5 group"
            >
              無料相談を申し込む
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
