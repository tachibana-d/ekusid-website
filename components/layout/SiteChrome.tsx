"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MascotWidget from "@/components/ui/MascotWidget";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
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
