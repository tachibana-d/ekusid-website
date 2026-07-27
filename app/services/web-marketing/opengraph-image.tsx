export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "Webマーケティング | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "WEB MARKETING",
    title: "集客を仕組み化し、\n成果へつなげる。",
    description: "SEO・AIO対策からWebサイト制作まで、不動産業界に精通したWebマーケティング支援。",
  });
}
