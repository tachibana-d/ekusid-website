"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const MESSAGES = [
  "こんにちは！案内役のエクシアです",
  "AI導入・SNS集客のご相談はこちら",
  "お気軽にお問い合わせください",
];

const DISMISS_KEY = "ekusid-mascot-dismissed";

export default function MascotWidget() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [poseB, setPoseB] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY) === "1") {
      setDismissed(true);
      return;
    }
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!visible || dismissed) return;
    const id = setInterval(() => setMsgIndex((i) => (i + 1) % MESSAGES.length), 4500);
    return () => clearInterval(id);
  }, [visible, dismissed]);

  useEffect(() => {
    if (!visible || dismissed || reduceMotion) return;
    const id = setInterval(() => setPoseB((p) => !p), 1500);
    return () => clearInterval(id);
  }, [visible, dismissed, reduceMotion]);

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
              aria-label="案内役を閉じる"
              className="absolute -left-2 -top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#0F2747] text-white shadow-md transition-colors hover:bg-[#081426]"
            >
              <X size={13} />
            </button>
            <Link
              href="/contact"
              aria-label="お問い合わせページへ（Ekusidの案内役）"
              className="group flex flex-col items-end gap-2"
            >
              <span className="relative block max-w-[220px] rounded-2xl rounded-br-md border border-[#0F2747]/10 bg-white px-3.5 py-2.5 text-[13px] font-medium leading-snug text-[#0F2747] shadow-lg">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={msgIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="block"
                  >
                    {MESSAGES[msgIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
              <motion.span
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="block rounded-[26%] bg-white p-1.5 shadow-xl ring-1 ring-[#0F2747]/10 transition-transform duration-300 group-hover:scale-105"
              >
                <span className="relative block h-24 w-24 sm:h-28 sm:w-28">
                  <Image
                    src="/mascot-exia-a.webp"
                    alt="Ekusidの案内役エクシア"
                    width={680}
                    height={680}
                    className={`absolute inset-0 h-full w-full rounded-[22%] object-cover transition-opacity duration-300 ${poseB ? "opacity-0" : "opacity-100"}`}
                  />
                  <Image
                    src="/mascot-exia-b.webp"
                    alt=""
                    width={680}
                    height={680}
                    className={`absolute inset-0 h-full w-full rounded-[22%] object-cover transition-opacity duration-300 ${poseB ? "opacity-100" : "opacity-0"}`}
                  />
                </span>
              </motion.span>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
