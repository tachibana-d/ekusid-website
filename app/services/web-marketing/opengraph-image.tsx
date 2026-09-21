export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "集客・マーケティング支援 | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "MARKETING SUPPORT",
    title: "集客から契約まで、\n導線をつなぐ。",
    description: "SNS・サイト・広告から問い合わせ後の顧客対応まで、一気通貫で支援します。",
  });
}
