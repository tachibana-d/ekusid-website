import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

interface OgImageProps {
  label: string;
  title: string;
  description: string;
}

export function buildOgImage({ label, title, description }: OgImageProps) {
  const titleLines = title.split("\n");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0F2747",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top: Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ color: "#ffffff", fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Ekusid
          </span>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#12B886",
              marginTop: 4,
              display: "flex",
            }}
          />
        </div>

        {/* Center: Page info */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: 40, height: 2, background: "#12B886", display: "flex" }} />
            <span style={{ color: "#12B886", fontSize: 16, fontWeight: 500, letterSpacing: "0.12em" }}>
              {label}
            </span>
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "-0.02em",
              maxWidth: 900,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {titleLines.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </div>
        </div>

        {/* Bottom: Description */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: 20,
              lineHeight: 1.6,
              maxWidth: 780,
              display: "flex",
            }}
          >
            {description}
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.35)",
              fontSize: 15,
              letterSpacing: "0.05em",
              display: "flex",
            }}
          >
            ekusid.co.jp
          </div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
