export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "サービス | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "SERVICES",
    title: "不動産業界に特化した\nITソリューション",
    description: "DXコンサルティングとWebマーケティングで、貴社の課題を解決します。",
  });
}
