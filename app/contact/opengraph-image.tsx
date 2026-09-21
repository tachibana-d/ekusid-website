export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "お問い合わせ | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "CONTACT",
    title: "まずはお気軽に\nご相談ください。",
    description: "Code X導入・活用、業務効率化、集客・マーケティングのご相談はこちらから。",
  });
}
