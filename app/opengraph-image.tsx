import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "合同会社Ekusid | 不動産×DX×Webマーケティング";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tags = ["DXコンサルティング", "Webマーケティング", "業務効率化"];

export default function Image() {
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

        {/* Center: Main tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div style={{ width: 40, height: 2, background: "#12B886", display: "flex" }} />
            <span style={{ color: "#12B886", fontSize: 16, fontWeight: 500, letterSpacing: "0.12em" }}>
              IT × 不動産DX
            </span>
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>ITで、企業を</span>
            <span>進化させる。</span>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              color: "rgba(255,255,255,0.65)",
              fontSize: 20,
              lineHeight: 1.6,
              display: "flex",
            }}
          >
            不動産業界の知見とITを融合。DXコンサルティング・Webマーケティングで企業の成長を支援します。
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  background: "rgba(18,184,134,0.15)",
                  border: "1px solid rgba(18,184,134,0.4)",
                  borderRadius: "8px",
                  padding: "8px 18px",
                  color: "#12B886",
                  fontSize: 15,
                  fontWeight: 500,
                  display: "flex",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
