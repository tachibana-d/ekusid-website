export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "会社概要 | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "ABOUT EKUSID",
    title: "ITで、企業を進化させる。",
    description: "代表 橘大輔が率いる、不動産業界の知見とITを融合したDXパートナー。",
  });
}
