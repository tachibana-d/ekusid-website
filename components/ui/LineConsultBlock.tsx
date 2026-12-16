import Image from "next/image";
import { MessageCircle } from "lucide-react";

// 株式会社Ekusid 公式LINE（@838nmode）の友だち追加短縮リンク。
export const LINE_SHORT_URL = "https://lin.ee/tujDIU4x";

export default function LineConsultBlock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex flex-col items-center gap-6 rounded-card border-2 border-emerald bg-emerald/5 p-6 sm:flex-row sm:gap-8 sm:p-8 ${className}`}
    >
      <div className="flex-1 text-center sm:text-left">
        <div className="mb-3 flex items-center justify-center gap-3 sm:justify-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald/15">
            <MessageCircle size={20} className="text-emerald" />
          </div>
          <h2 className="text-xl font-bold text-navy">LINEでも相談できます</h2>
        </div>
        <p className="mb-6 text-sm leading-relaxed text-text-gray">
          友だち追加後、トークでそのまま相談できます。
        </p>
        <a
          href={LINE_SHORT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-emerald py-3.5 pl-7 pr-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-emerald-light"
        >
          LINEで友だち追加
          <span className="h-1.5 w-1.5 rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
      <div className="shrink-0 rounded-xl border border-emerald/30 bg-white p-3">
        <Image
          src="/line-qr.png"
          alt="株式会社Ekusid 公式LINE 友だち追加用QRコード"
          width={140}
          height={140}
        />
      </div>
    </div>
  );
}
