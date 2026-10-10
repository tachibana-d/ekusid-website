import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  サービス: [
    { href: "/services/dx-consulting", label: "Codex導入・活用支援" },
    { href: "/services/web-marketing", label: "集客・マーケティング支援" },
  ],
  会社情報: [
    { href: "/about", label: "会社概要" },
    { href: "/blog", label: "ブログ" },
    { href: "/contact", label: "お問い合わせ" },
  ],
  法的情報: [
    { href: "/privacy", label: "プライバシーポリシー" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-base py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="Ekusid ホーム">
              <Image
                src="/ekusid-logo-mark.jpeg"
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 -translate-y-px rounded-lg object-contain object-center"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              「ITを導入する」から、<br />「ITを成果につなげる」へ。
            </p>
            <p className="text-white/40 text-xs mt-4 leading-relaxed">
              Codex・AIを不動産業務に組み込み、<br />
              集客から契約まで伴走するパートナー。
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white/40 text-xs font-medium tracking-widest uppercase mb-4">
                {category}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 text-sm hover:text-emerald transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} 株式会社Ekusid. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            代表取締役 橘 大輔
          </p>
        </div>
      </div>
    </footer>
  );
}
