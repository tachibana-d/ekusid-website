"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const SESSION_KEY = "ekusid-intro-done";

interface OpeningLoaderProps {
  /** Called when the curtain starts lifting, so the hero can begin its reveal. */
  onDone: () => void;
}

/**
 * Short brand intro shown once per session: the logo settles in on a
 * deep-navy screen, an emerald line sweeps under it, then the whole
 * screen lifts away like a curtain.
 */
export default function OpeningLoader({ onDone }: OpeningLoaderProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setPhase("gone");
      onDone();
      return;
    }
    document.body.style.overflow = "hidden";
    const hold = reduced ? 250 : 1250;
    const t1 = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.body.style.overflow = "";
      setPhase("leave");
      onDone();
    }, hold);
    const t2 = setTimeout(() => setPhase("gone"), hold + 800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone") return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-deep"
      initial={{ y: 0 }}
      animate={phase === "leave" ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <motion.div
        initial={{ opacity: 0, scale: reduced ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-4"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2.5 shadow-lg">
          <Image
            src="/ekusid-logo.png"
            alt=""
            width={1254}
            height={1254}
            className="h-full w-full object-contain"
            priority
          />
        </span>
        <span className="font-display text-4xl font-semibold tracking-wide text-white">
          Ekusid
        </span>
      </motion.div>

      <motion.span
        className="mt-7 block h-[2px] w-44 origin-left bg-emerald"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: reduced ? 0.2 : 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="mt-4 font-display text-[11px] font-medium uppercase tracking-[0.35em] text-white/50"
      >
        Real Estate × Technology
      </motion.p>
    </motion.div>
  );
}
