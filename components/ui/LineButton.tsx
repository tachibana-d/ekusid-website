import { MessageCircle } from "lucide-react";

// 株式会社Ekusid 公式LINE（@838nmode）の友だち追加リンク。
// 2026-11-30に公式の友だち追加ページ（line.me/R/ti/p/@838nmode）が
// 同アカウントのQRコード（qr-official.line.me/gs/M_838nmode_GW.png）を
// 表示することを確認済み。
export const LINE_ADD_URL = "https://line.me/R/ti/p/@838nmode";

export default function LineButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={LINE_ADD_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2.5 pl-7 pr-5 py-4 bg-[#06C755] text-white text-sm font-medium rounded-full transition-colors duration-300 hover:bg-[#05B34C] ${className}`}
    >
      <MessageCircle size={17} className="shrink-0" />
      LINEで簡単相談
      <span className="w-1.5 h-1.5 rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}
