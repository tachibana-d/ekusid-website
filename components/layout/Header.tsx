"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LINE_ADD_URL } from "@/components/ui/LineButton";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/about", label: "会社概要" },
  { href: "/services", label: "サービス" },
  { href: "/blog", label: "ブログ" },
];

// Pages with a dark hero — header text is white when transparent
const DARK_HERO_PATHS = [
  "/",
  "/services/dx-consulting",
  "/services/web-marketing",
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const consultation = pathname === "/services/line-ai"
    ? { href: LINE_ADD_URL, label: "LINEで相談", target: "_blank", rel: "noopener noreferrer" }
    : { href: "/contact", label: "無料相談" };
  const isDarkHero = DARK_HERO_PATHS.includes(pathname);
  const isTransparent = !scrolled && isDarkHero;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-sm border-b border-border-base shadow-sm"
      }`}
    >
      <div className="container-base flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group" aria-label="Ekusid ホーム">
          <Image
            src="/ekusid-mark-official.png"
            alt=""
            width={36}
            height={36}
            priority
            className="h-9 w-9 -translate-y-px rounded-lg object-contain object-center"
          />
          <span
            className={`font-display text-xl font-semibold tracking-[0.08em] transition-colors duration-300 ${
              isTransparent ? "text-white" : "text-navy"
            }`}
          >
            Ekusid
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium tracking-[0.14em] transition-colors duration-200 hover:text-emerald ${
                pathname.startsWith(link.href)
                  ? isTransparent ? "text-white" : "text-navy"
                  : isTransparent ? "text-white/70" : "text-text-gray"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={consultation.href}
            target={consultation.target}
            rel={consultation.rel}
            className={`group inline-flex items-center gap-2.5 pl-6 pr-4 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
              isTransparent
                ? "border border-white/60 text-white hover:bg-white hover:text-navy"
                : "bg-navy text-white hover:bg-navy-light"
            }`}
          >
            {consultation.label}
            <span className="w-1.5 h-1.5 rounded-full bg-emerald transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden p-2 ${isTransparent ? "text-white" : "text-navy"}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden max-h-[calc(100svh-4rem)] overflow-y-auto bg-white border-t border-border-base">
          <nav className="container-base py-4 sm:py-6 flex flex-col gap-1">
            {[...navLinks, consultation].map(({ label, ...link }) => (
              <Link
                key={link.href}
                {...link}
                className="text-navy font-medium py-3 px-2 border-b border-border-base last:border-0 hover:text-emerald transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
