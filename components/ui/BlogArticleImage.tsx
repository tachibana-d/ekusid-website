import Image from "next/image";
import { posts } from "@/lib/blog-posts";

// Display each supplied panel without changing its embedded typography or artwork.
const panels: Record<string, { x: number; y: number; width: number; height: number }> = {
  "real-estate-dx-first-steps": { x: 0, y: 0, width: 504, height: 508 },
  "what-is-aio": { x: 516, y: 0, width: 504, height: 508 },
  "cloud-tools-for-real-estate": { x: 1032, y: 0, width: 504, height: 508 },
  "ai-consultation-page-effects": { x: 0, y: 519, width: 504, height: 505 },
  "it-subsidy-2026": { x: 516, y: 519, width: 504, height: 505 },
  "real-estate-website-cta-design": { x: 1032, y: 519, width: 504, height: 505 },
};

export default function BlogArticleImage({ slug, detail = false }: { slug: string; detail?: boolean }) {
  const panel = panels[slug];

  // Articles without a sprite panel use their own photo (Post.image) when set.
  if (!panel) {
    const photo = posts.find((p) => p.slug === slug)?.image;
    if (!photo) return null;
    return (
      <div className={`relative aspect-[3/2] overflow-hidden bg-bg-light ${detail ? "rounded-card border border-border-base mb-8" : "border-b border-border-base"}`}>
        <Image
          src={photo}
          alt=""
          fill
          sizes={detail ? "(max-width: 768px) 100vw, 880px" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-bg-light ${detail ? "rounded-card border border-border-base mb-8" : "border-b border-border-base"}`} style={{ aspectRatio: `${panel.width} / ${panel.height}` }}>
      <Image
        src="/blog-article-panels.png"
        alt=""
        width={1536}
        height={1024}
        quality={90}
        sizes={detail ? "(max-width: 768px) 300vw, 1850px" : "(max-width: 768px) 300vw, (max-width: 1024px) 150vw, 1100px"}
        className="absolute"
        style={{
          maxWidth: "none",
          width: `${1536 / panel.width * 100}%`,
          height: "auto",
          left: `${-panel.x / panel.width * 100}%`,
          top: `${-panel.y / panel.height * 100}%`,
        }}
      />
    </div>
  );
}
