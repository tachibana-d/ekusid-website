import { MetadataRoute } from "next";
import { posts } from "@/lib/blog-posts";

const BASE_URL = "https://ekusid.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // lastmod = last git commit date of the page file (or related data file).
  // Top page omitted: page.tsx unchanged since 2026-07-27 but layout components
  // changed later; accurate date cannot be determined from a single file.
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date("2026-10-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date("2026-10-15"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/dx-consulting`,
      lastModified: new Date("2026-10-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/web-marketing`,
      lastModified: new Date("2026-10-10"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services/line-ai`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date("2026-10-10"),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      // lastmod = last time blog-posts.ts was updated (new articles added)
      url: `${BASE_URL}/blog`,
      lastModified: new Date("2026-09-21"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date("2026-11-04"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const blogPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
