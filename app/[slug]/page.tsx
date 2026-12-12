import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, Clock, ExternalLink } from "lucide-react";
import { getPostBySlug, getAllSlugs, posts } from "@/lib/blog-posts";
import BlogArticleImage from "@/components/ui/BlogArticleImage";
import { GhostText } from "@/components/ui/PageHero";
import ContactCta from "@/components/sections/ContactCta";
import LineConsultBlock from "@/components/ui/LineConsultBlock";
import { LineReveal, Reveal } from "@/components/ui/Motion";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "記事が見つかりません" };
  const url = `https://ekusid.com/${post.slug}`;
  const ogImage = post.image ?? "/ogp-ekusid-v2-1200x630.png";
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
      publishedTime: post.date,
      images: [{ url: ogImage, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Ekusid`,
      description: post.excerpt,
      images: [ogImage],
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

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "ja",
    mainEntityOfPage: `https://ekusid.com/${post.slug}`,
    ...(post.image ? { image: `https://ekusid.com${post.image}` } : {}),
    author: {
      "@type": "Person",
      name: "橘 大輔",
      jobTitle: "代表取締役",
      worksFor: { "@type": "Organization", name: "株式会社Ekusid" },
    },
    publisher: {
      "@type": "Organization",
      name: "株式会社Ekusid",
      url: "https://ekusid.com",
    },
  };

  const faqJsonLd =
    post.faq && post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      {/* Header band */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <GhostText word="Blog" tone="white" className="right-0 top-16 lg:top-10" />
        <div className="container-base relative max-w-3xl pb-14 pt-32 sm:pt-36">
          <Reveal>
            <Link
              href="/blog"
              className="mb-10 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft size={14} />
              ブログ一覧に戻る
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <span className="mb-5 inline-block rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
              {post.category}
            </span>
          </Reveal>

          <h1 className="mb-7 text-3xl font-bold leading-snug tracking-tight lg:text-4xl">
            <LineReveal delay={0.1}>{post.title}</LineReveal>
          </h1>

          <Reveal delay={0.2}>
            <div className="flex items-center gap-4 border-b border-white/15 pb-9 text-sm text-white/60">
              <span>{post.date}</span>
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {post.readTime}で読める
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Article body */}
      <section className="bg-white pb-20 pt-12">
        <div className="container-base max-w-3xl">
          <Reveal>
            <BlogArticleImage slug={post.slug} detail />
          </Reveal>

          {/* Lead paragraph */}
          <Reveal>
            <p className="mb-10 border-b border-border-base pb-10 text-lg font-medium leading-[1.9] text-text-gray">
              {post.excerpt}
            </p>
          </Reveal>

          {/* Key points */}
          {post.points && post.points.length > 0 && (
            <Reveal>
              <div className="mb-12 rounded-card border border-emerald/30 bg-emerald/5 p-6 sm:p-8">
                <p className="mb-4 text-sm font-bold tracking-wide text-navy">
                  この記事の要点
                </p>
                <ul className="space-y-3">
                  {post.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-base leading-[1.8] text-text-gray"
                    >
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          <div className="space-y-10">
            {post.content.map((section, i) => (
              <Reveal key={i} y={24}>
                <div>
                  {section.heading && (
                    <h2 className="mb-4 border-b-2 border-emerald/30 pb-3 text-xl font-bold text-navy">
                      {section.heading}
                    </h2>
                  )}
                  <p className="text-base leading-[1.95] text-text-gray">
                    {section.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Checklist */}
          {post.checklist && post.checklist.length > 0 && (
            <Reveal>
              <div className="mt-14 rounded-card bg-navy p-6 text-white sm:p-8">
                <h2 className="mb-5 text-lg font-bold">
                  まとめ：明日からできること
                </h2>
                <ul className="space-y-3">
                  {post.checklist.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-base leading-[1.8] text-white/90"
                    >
                      <Check size={18} className="mt-1 shrink-0 text-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {/* FAQ */}
          {post.faq && post.faq.length > 0 && (
            <Reveal>
              <div className="mt-14">
                <h2 className="mb-6 border-b-2 border-emerald/30 pb-3 text-xl font-bold text-navy">
                  よくある質問
                </h2>
                <div className="space-y-6">
                  {post.faq.map((item, i) => (
                    <div key={i}>
                      <p className="mb-2 flex items-start gap-2 font-bold text-navy">
                        <span className="shrink-0 text-emerald">Q.</span>
                        <span>{item.q}</span>
                      </p>
                      <p className="flex items-start gap-2 text-base leading-[1.9] text-text-gray">
                        <span className="shrink-0 font-bold text-navy">A.</span>
                        <span>{item.a}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {/* Sources */}
          {post.sources && post.sources.length > 0 && (
            <Reveal>
              <div className="mt-14 border-t border-border-base pt-8">
                <h2 className="mb-4 text-sm font-bold text-navy">出典</h2>
                <ul className="space-y-2">
                  {post.sources.map((source, i) => (
                    <li key={i}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-1.5 text-sm leading-[1.8] text-text-gray underline decoration-border-base underline-offset-4 transition-colors hover:text-emerald"
                      >
                        <span>{source.label}</span>
                        <ExternalLink size={13} className="mt-1 shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {/* Author */}
          <Reveal>
            <div className="mt-16 flex items-center gap-4 border-t border-border-base pt-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy">
                <span className="text-sm font-bold text-white">橘</span>
              </div>
              <div>
                <p className="text-sm font-bold text-navy">橘 大輔</p>
                <p className="mt-0.5 text-xs text-text-gray">
                  代表取締役 / 株式会社Ekusid｜宅地建物取引士・賃貸不動産経営管理士・2級FP技能士
                </p>
              </div>
            </div>
          </Reveal>

          {/* LINE consult */}
          <Reveal>
            <LineConsultBlock className="mt-12" />
          </Reveal>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="bg-bg-light py-16">
          <div className="container-base max-w-3xl">
            <Reveal>
              <h2 className="mb-6 text-lg font-bold text-navy">関連記事</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/${p.slug}`}
                    className="group rounded-card border border-border-base bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald hover:shadow-card-hover"
                  >
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        categoryColors[p.category] ?? "bg-bg-light text-navy"
                      }`}
                    >
                      {p.category}
                    </span>
                    <h3 className="mt-3 text-sm font-bold leading-snug text-navy transition-colors line-clamp-2 group-hover:text-emerald">
                      {p.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
