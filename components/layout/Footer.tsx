import Link from "next/link";
import Image from "next/image";
import LineButton from "@/components/ui/LineButton";

const footerLinks = {
  サービス: [
    { href: "/services/dx-consulting", label: "AI・IT導入支援" },
    { href: "/services/web-marketing", label: "SNS集客支援" },
  ],
  会社情報: [
    { href: "/about", label: "会社概要" },
    { href: "/blog", label: "ブログ" },
    { href: "/contact", label: "お問い合わせ" },
  ],
  法的情報: [{ href: "/privacy", label: "プライバシーポリシー" }],
};

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white relative overflow-hidden">
      <div className="container-base pt-20 lg:pt-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 pb-14">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5" aria-label="Ekusid ホーム">
              <Image
                src="/ekusid-logo-mark.jpeg"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 -translate-y-px rounded-lg object-contain object-center"
              />
              <span className="font-display text-xl font-semibold tracking-[0.08em]">Ekusid</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              「ITを導入する」から、<br />
              「ITを成果につなげる」へ。
            </p>
            <p className="text-white/60 text-xs mt-4 leading-relaxed">
              AI・ITを不動産業務に組み込み、
              <br />
              集客から契約まで伴走するパートナー。
            </p>
            <LineButton className="mt-7 !pl-6 !pr-4 !py-3 text-[13px]" />
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white/65 text-xs font-medium tracking-[0.2em] uppercase mb-5">
                {category}
              </h3>
              <ul className="flex flex-col gap-3.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2.5 text-white/80 text-sm hover:text-white transition-colors duration-200"
                    >
                      <span className="w-1 h-1 rounded-full bg-emerald transition-transform duration-300 group-hover:scale-150" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-xs">
            © {new Date().getFullYear()} 株式会社Ekusid. All rights reserved.
          </p>
          <p className="text-white/55 text-xs">代表取締役 橘 大輔</p>
        </div>
      </div>

      {/* Giant watermark word */}
      <div className="relative select-none pointer-events-none overflow-hidden" aria-hidden="true">
        <p className="font-display text-white/[0.05] font-semibold leading-[0.8] tracking-tight text-[22vw] lg:text-[340px] text-center -mb-[0.24em]">
          Ekusid
        </p>
      </div>
    </footer>
  );
}
