/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep local dev assets separate from production builds run in the same checkout.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  async redirects() {
    // Articles are served at /<slug>; send old /blog/<slug> links there.
    // Slugs never contain a dot, so static assets under /blog/ (e.g.
    // /blog/<slug>.webp thumbnails) are not caught by this redirect.
    return [{ source: "/blog/:slug([^./]+)", destination: "/:slug", permanent: false }];
  },
  async rewrites() {
    // Keep legacy OGP URLs working and serve the current 1200x630 Codex OGP image from them.
    const legacyOgImages = [
      "/ogp-ekusid.png",
      "/ogp-ekusid-code-x.png",
      "/opengraph-image",
      "/about/opengraph-image",
      "/contact/opengraph-image",
      "/services/opengraph-image",
      "/services/dx-consulting/opengraph-image",
      "/services/web-marketing/opengraph-image",
    ];

    return {
      beforeFiles: legacyOgImages.map((source) => ({
        source,
        destination: "/ogp-ekusid-v2-1200x630.png",
      })),
    };
  },
};

export default nextConfig;
