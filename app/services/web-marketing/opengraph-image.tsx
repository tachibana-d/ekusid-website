export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "Webマーケティング | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "WEB MARKETING",
    title: "集客を仕組み化し、\n成果へつなげる。",
    description: "サイト・SEO・広告・SNSを一貫支援。月次レポートと改善提案で不動産会社の集客に伴走。",
  });
}
