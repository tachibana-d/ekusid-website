"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const SESSION_KEY = "ekusid-intro-done";
const EASE = [0.16, 1, 0.3, 1] as const;

interface OpeningLoaderProps {
  /** Called when the curtain starts lifting, so the hero can begin its reveal. */
  onDone: () => void;
}

const wordmark = ["E", "k", "u", "s", "i", "d"];

/**
 * Brand intro shown once per session, staged after the company's key
 * visual: light trails draw themselves across a deep-navy screen, the
 * glowing logo mark sharpens into focus, the wordmark rises letter by
 * letter, and the screen lifts away like a curtain.
 */
export default function OpeningLoader({ onDone }: OpeningLoaderProps) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setPhase("gone");
      onDone();
      return;
    }
    document.body.style.overflow = "hidden";
    const hold = reduced ? 300 : 2050;
    const t1 = setTimeout(() => {
      sessionStorage.setItem(SESSION_KEY, "1");
      document.body.style.overflow = "";
      setPhase("leave");
      onDone();
    }, hold);
    const t2 = setTimeout(() => setPhase("gone"), hold + 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === "gone" || !mounted) return null;

  // Rendered through a portal at body level with explicit viewport sizing:
  // a fixed overlay nested inside page sections can be offset when any
  // ancestor creates a containing block, so the loader escapes the tree.
  return createPortal(
    <motion.div
      className="fixed left-0 top-0 z-[100] h-[100dvh] w-[100dvw] overflow-hidden bg-navy-deep"
      initial={{ y: 0 }}
      animate={phase === "leave" ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      {/* Ambient glows drifting slowly */}
      {!reduced && (
        <>
          <motion.div
            className="absolute -left-40 top-[-20%] h-[34rem] w-[34rem] rounded-full bg-emerald/25 blur-[120px]"
            animate={{ x: [0, 90, 0], y: [0, 40, 0], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -right-48 bottom-[-25%] h-[38rem] w-[38rem] rounded-full bg-[#1B5FC4]/30 blur-[130px]"
            animate={{ x: [0, -80, 0], y: [0, -30, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Light trails drawing themselves across the screen */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="trail-a" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#12B886" stopOpacity="0" />
            <stop offset="35%" stopColor="#12B886" />
            <stop offset="70%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trail-b" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="50%" stopColor="#12B886" />
            <stop offset="100%" stopColor="#12B886" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -60 690 C 380 590, 760 800, 1080 640 S 1420 470, 1520 430"
          stroke="url(#trail-a)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 10px rgba(18,184,134,0.8))" }}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: reduced ? 0.2 : 1.7, delay: 0.15, ease: "easeInOut" }}
        />
        <motion.path
          d="M -60 240 C 300 320, 700 180, 1040 260 S 1400 330, 1520 300"
          stroke="url(#trail-b)"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ filter: "drop-shadow(0 0 8px rgba(56,189,248,0.7))" }}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: reduced ? 0.2 : 1.9, delay: 0.35, ease: "easeInOut" }}
        />
      </svg>

      {/* Center stage: mark + wordmark, grid-centered on the full viewport */}
      <motion.div
        className="relative z-10 grid h-full w-full place-items-center px-6"
        animate={phase === "leave" ? { opacity: 0, scale: 0.985 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="flex flex-col items-center">
          {/* Stacked lockup: every element is centered on its own axis */}
          <motion.div
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.88, filter: "blur(10px)" }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="relative"
          >
            {!reduced && (
              <motion.span
                className="absolute inset-0 -z-10 rounded-full bg-emerald/35 blur-2xl"
                animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.9, 1.08, 0.9] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
            <Image
              src="/ekusid-mark-glow.png"
              alt=""
              width={401}
              height={451}
              priority
              className="h-36 w-auto sm:h-48"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
            className="mt-7 text-sm font-medium tracking-[0.5em] text-white/70"
          >
            株式会社
          </motion.p>

          <h2 className="mt-2 flex overflow-hidden font-display text-6xl font-semibold tracking-wide text-white sm:text-7xl">
            {wordmark.map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: "60%" }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: "0%" }}
                transition={{ duration: 0.7, delay: 0.65 + i * 0.06, ease: EASE }}
              >
                {letter}
              </motion.span>
            ))}
          </h2>

          <motion.span
            className="mt-8 block h-[2px] w-52 bg-gradient-to-r from-emerald via-emerald to-sky-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduced ? 0.2 : 1.1, delay: 0.95, ease: EASE }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.25 }}
            className="mt-5 font-display text-[11px] font-medium uppercase tracking-[0.4em] text-white/50"
          >
            Real Estate × Technology
          </motion.p>
        </div>
      </motion.div>

      {/* Emerald leading edge while the curtain lifts */}
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-emerald" />
    </motion.div>,
    document.body
  );
}
