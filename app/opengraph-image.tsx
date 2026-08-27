import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "株式会社Ekusid | 不動産×DX×Webマーケティング";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // Load Noto Sans JP Bold for Japanese text rendering
  const fontData = await fetch(
    "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700",
    { headers: { "User-Agent": "Mozilla/5.0" } }
  )
    .then((r) => r.text())
    .then((css) => {
      const url = css.match(
        /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/
      )?.[1];
      return url ? fetch(url).then((r) => r.arrayBuffer()) : null;
    })
    .catch(() => null);

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0F2747",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px 90px",
          position: "relative",
          overflow: "hidden",
          fontFamily: fontData ? "NotoSansJP" : "sans-serif",
        }}
      >
        {/* Decorative circle top-right */}
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(18,184,134,0.18) 0%, transparent 70%)",
            display: "flex",
          }}
        />
        {/* Decorative circle bottom-left */}
        <div
          style={{
            position: "absolute",
            left: -60,
            bottom: -60,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(18,184,134,0.08) 0%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Emerald accent bar */}
        <div
          style={{
            width: 52,
            height: 4,
            background: "#12B886",
            borderRadius: 2,
            marginBottom: 28,
            display: "flex",
          }}
        />

        {/* Main title */}
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "-2px",
            lineHeight: 1,
            marginBottom: 20,
            display: "flex",
          }}
        >
          Ekusid
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: "rgba(255,255,255,0.75)",
            lineHeight: 1.5,
            marginBottom: 48,
            display: "flex",
            gap: 12,
          }}
        >
          <span style={{ color: "#12B886" }}>不動産</span>
          <span style={{ color: "rgba(255,255,255,0.35)" }}>×</span>
          <span>DX</span>
          <span style={{ color: "rgba(255,255,255,0.35)" }}>×</span>
          <span>Webマーケティング</span>
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 18,
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.7,
            maxWidth: 640,
            display: "flex",
          }}
        >
          不動産業界の知見とIT技術を融合し、業務改善とWeb戦略で企業成長を支援するDXパートナー。
        </div>

        {/* Bottom: URL */}
        <div
          style={{
            position: "absolute",
            bottom: 56,
            left: 90,
            fontSize: 16,
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "0.08em",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 20,
              height: 1,
              background: "#12B886",
              display: "flex",
            }}
          />
          ekusid.co.jp
        </div>
      </div>
    ),
    {
      ...size,
      ...(fontData
        ? {
            fonts: [
              {
                name: "NotoSansJP",
                data: fontData,
                style: "normal",
                weight: 700,
              },
            ],
          }
        : {}),
    }
  );
}
