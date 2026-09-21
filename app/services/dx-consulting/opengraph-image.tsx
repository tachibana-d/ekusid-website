export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "Code X導入・活用コンサルティング | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "CODE X CONSULTING",
    title: "不動産業務にCode Xを\n組み込む。",
    description: "業務効率化・コスト削減を、導入から研修・運用定着まで伴走します。",
  });
}
