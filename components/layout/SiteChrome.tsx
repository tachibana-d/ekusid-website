"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MascotWidget from "@/components/ui/MascotWidget";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // 案内役から /contact へ遷移したときは、必ずページ最上部から表示する
  useEffect(() => {
    if (sessionStorage.getItem("ekusid-force-top") === "1") {
      sessionStorage.removeItem("ekusid-force-top");
      window.scrollTo(0, 0);
      const raf = requestAnimationFrame(() => window.scrollTo(0, 0));
      const t = setTimeout(() => window.scrollTo(0, 0), 350);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t);
      };
    }
  }, [pathname]);
  const isResponseDemo = pathname === "/suumo-response" || pathname.startsWith("/suumo-response/") || pathname === "/suumo-response-before" || pathname.startsWith("/suumo-response-before/");

  if (isResponseDemo) return <>{children}</>;

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <MascotWidget />
    </>
  );
}
