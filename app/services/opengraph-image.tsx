export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "サービス | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "SERVICES",
    title: "不動産業務にCode Xを\n組み込む伴走支援",
    description: "業務効率化・コスト削減と集客・マーケティングを一気通貫で支援します。",
  });
}
