"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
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
          : "bg-white/97 backdrop-blur-sm border-b border-border-base shadow-sm"
      }`}
    >
      <div className="container-base flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span
            className={`font-bold text-xl tracking-tight transition-colors duration-300 ${
              isTransparent ? "text-white" : "text-navy"
            }`}
          >
            Ekusid
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald group-hover:scale-150 transition-transform" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-200 hover:text-emerald ${
                pathname.startsWith(link.href)
                  ? isTransparent ? "text-white" : "text-navy"
                  : isTransparent ? "text-white/70" : "text-text-gray"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium rounded-btn transition-all duration-300 hover:-translate-y-0.5 ${
              isTransparent
                ? "border border-white/60 text-white hover:bg-white hover:text-navy"
                : "bg-navy text-white hover:bg-navy-light hover:shadow-btn"
            }`}
          >
            お問い合わせ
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
            {[...navLinks, { href: "/contact", label: "お問い合わせ" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-navy font-medium py-3 px-2 border-b border-border-base last:border-0 hover:text-emerald transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
