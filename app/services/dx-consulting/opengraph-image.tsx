export { ogSize as size, ogContentType as contentType } from "@/lib/og-image";
import { buildOgImage } from "@/lib/og-image";

export const runtime = "edge";
export const alt = "DXコンサルティング | Ekusid";

export default function Image() {
  return buildOgImage({
    label: "DX CONSULTING",
    title: "変化をチャンスに、\n未来を共に創る。",
    description: "現場を知るコンサルタントが、業務効率化からAI活用まで伴走型で支援します。",
  });
}
