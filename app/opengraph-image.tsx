import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "株式会社Ekusid | 不動産×DX×Webマーケティング";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          fontFamily: "sans-serif",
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
            background: "radial-gradient(circle, rgba(18,184,134,0.18) 0%, transparent 70%)",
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
            background: "radial-gradient(circle, rgba(18,184,134,0.08) 0%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Emerald accent bar */}
        <div style={{ width: 52, height: 4, background: "#12B886", borderRadius: 2, marginBottom: 28, display: "flex" }} />

        {/* Main title */}
        <div style={{ fontSize: 80, fontWeight: 700, color: "#FFFFFF", letterSpacing: "-2px", lineHeight: 1, marginBottom: 20, display: "flex" }}>
          Ekusid
        </div>

        {/* Tagline */}
        <div style={{ fontSize: 28, fontWeight: 700, color: "rgba(255,255,255,0.75)", lineHeight: 1.5, marginBottom: 48, display: "flex", gap: 12 }}>
          Real Estate
          <span style={{ color: "rgba(255,255,255,0.35)" }}>×</span>
          DX
          <span style={{ color: "rgba(255,255,255,0.35)" }}>×</span>
          Web Marketing
        </div>

        {/* Company name */}
        <div style={{ fontSize: 18, color: "rgba(255,255,255,0.45)", display: "flex" }}>
          株式会社Ekusid
        </div>

        {/* Bottom URL */}
        <div style={{ position: "absolute", bottom: 56, left: 90, fontSize: 16, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 20, height: 1, background: "#12B886", display: "flex" }} />
          ekusid.co.jp
        </div>
      </div>
    ),
    { ...size }
  );
}
