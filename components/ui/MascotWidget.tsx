"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LINE_ADD_URL } from "@/components/ui/LineButton";
import { X } from "lucide-react";

const MESSAGES = [
  "こんにちは！案内役のエクシィです",
  "AI導入・SNS集客のご相談はこちら",
  "お気軽にお問い合わせください",
];

const DISMISS_KEY = "ekusid-mascot-dismissed";

export default function MascotWidget() {
  const pathname = usePathname();
  const isLinePage = pathname === "/services/line-ai";
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY) === "1") {
      setDismissed(true);
      return;
    }
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible || dismissed || isLinePage) return;
    const id = setInterval(() => setMsgIndex((i) => (i + 1) % MESSAGES.length), 4500);
    return () => clearInterval(id);
  }, [visible, dismissed, isLinePage]);

  if (pathname === "/contact" || dismissed) return null;

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6"
        >
          <div className="relative flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={dismiss}
              aria-label="エクシィを閉じる"
              className="absolute -left-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#0F2747] text-white shadow-md transition-colors hover:bg-[#081426]"
            >
              <X size={13} />
            </button>
            <Link
              href={isLinePage ? LINE_ADD_URL : "/contact"}
              target={isLinePage ? "_blank" : undefined}
              rel={isLinePage ? "noopener noreferrer" : undefined}
              onClick={isLinePage ? undefined : () => sessionStorage.setItem("ekusid-force-top", "1")}
              aria-label={isLinePage ? "LINEで相談（案内役のエクシィ）" : "お問い合わせページへ（案内役のエクシィ）"}
              className="group flex flex-col items-end gap-2"
            >
              <span className="relative block max-w-[132px] rounded-lg rounded-br-md border border-[#0F2747]/10 bg-white px-2 py-1 text-[10px] font-medium leading-snug text-[#0F2747] shadow-md">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={msgIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="block"
                  >
                    {isLinePage ? "LINEでお気軽にご相談ください" : MESSAGES[msgIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <motion.span
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -6, 0], rotate: [-1.3, 1.3, -1.3], scale: [1, 1.018, 1] }
                }
                transition={{
                  y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 3.9, repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                }}
                style={{ transformOrigin: "50% 100%" }}
                className="block"
              >
                <Image
                  src="/mascot-penguin.webp"
                  alt="Ekusidの案内キャラクター"
                  width={560}
                  height={716}
                  className="h-[4.5rem] w-auto drop-shadow-[0_10px_16px_rgba(8,20,38,0.35)] sm:h-[5.5rem]"
                />
              </motion.span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
