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

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$";

/** Decodes text out of random glyphs, locking the letters in one by one. */
function useScramble(text: string, startDelayMs: number, disabled: boolean) {
  const [out, setOut] = useState(disabled ? text : "");
  useEffect(() => {
    if (disabled) {
      setOut(text);
      return;
    }
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      let frame = 0;
      interval = window.setInterval(() => {
        frame += 1;
        const locked = Math.floor(frame / 3);
        if (locked >= text.length) {
          setOut(text);
          window.clearInterval(interval);
          return;
        }
        let s = "";
        for (let i = 0; i < text.length; i++) {
          s +=
            i < locked
              ? text[i]
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setOut(s);
      }, 30);
    }, startDelayMs);
    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [text, startDelayMs, disabled]);
  return out;
}

/**
 * Brand intro shown once per session. Nothing is on screen at first:
 * light trails draw themselves across a deep-navy screen, a scanline
 * materializes the logo mark out of blur and brightness, the wordmark
 * decodes itself letter by letter, and the screen lifts like a curtain.
 */
export default function OpeningLoader({ onDone }: OpeningLoaderProps) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");
  // Preview switcher for the mark entrance timing (?loader=1|2|3).
  // Removed once a variant is chosen; the chosen timing becomes the default.
  const [variant, setVariant] = useState(1);
  const scrambled = useScramble("Ekusid", 700, !!reduced);

  useEffect(() => {
    const v = Number(new URLSearchParams(window.location.search).get("loader"));
    if (v === 1 || v === 2 || v === 3) setVariant(v);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) {
      setPhase("gone");
      onDone();
      return;
    }
    document.body.style.overflow = "hidden";
    const hold = reduced ? 300 : 2500;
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
      className="fixed left-0 top-0 z-[100] h-[100dvh] w-[100dvw] overflow-hidden bg-[#07142D]"
      initial={{ y: 0 }}
      animate={phase === "leave" ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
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
          strokeWidth="13"
          strokeLinecap="round"
          style={{ filter: "blur(7px)" }}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.38 }}
          transition={{ duration: reduced ? 0.2 : 1.7, delay: 0.15, ease: "easeInOut" }}
        />
        <motion.path
          d="M -60 240 C 300 320, 700 180, 1040 260 S 1400 330, 1520 300"
          stroke="url(#trail-b)"
          strokeWidth="9"
          strokeLinecap="round"
          style={{ filter: "blur(6px)" }}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.3 }}
          transition={{ duration: reduced ? 0.2 : 1.9, delay: 0.35, ease: "easeInOut" }}
        />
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

      {/* Radial glow behind the lockup, echoing the light around the
          mark in the brand banner so the photo sits in the same gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_38%,rgba(18,78,168,0.8),rgba(9,38,92,0.38)_55%,transparent_80%)]" />

      {/* Center stage: mark + wordmark, grid-centered on the full viewport */}
      <motion.div
        className="relative z-10 grid h-full w-full place-items-center px-6"
        animate={phase === "leave" ? { opacity: 0, scale: 0.985 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="flex flex-col items-center">
          {/* Stacked lockup: every element is centered on its own axis.
              The mark materializes under a scanline, then glitches once
              as it locks in; the wordmark decodes itself beneath it. */}
          <motion.div
            className="relative"
            animate={reduced ? undefined : { x: [0, 0, -5, 3, -1, 0] }}
            transition={{
              duration: 0.3,
              delay: variant === 3 ? 1.55 : 1.32,
              times: [0, 0.55, 0.65, 0.78, 0.9, 1],
            }}
          >
            <motion.div
              initial={
                reduced
                  ? { opacity: 0 }
                  : variant === 1
                    ? { opacity: 0, scale: 0.94, filter: "blur(10px)" }
                    : variant === 2
                      ? { opacity: 0, clipPath: "inset(0 0 100% 0)" }
                      : { opacity: 0.16, filter: "brightness(0.55)" }
              }
              animate={
                reduced
                  ? { opacity: 1 }
                  : variant === 1
                    ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                    : variant === 2
                      ? { opacity: 1, clipPath: "inset(0 0 0% 0)" }
                      : {
                          opacity: [0.16, 0.16, 1, 1],
                          filter: [
                            "brightness(0.55)",
                            "brightness(0.55)",
                            "brightness(1.3)",
                            "brightness(1)",
                          ],
                        }
              }
              transition={
                reduced
                  ? { duration: 0.3 }
                  : variant === 3
                    ? {
                        duration: 1.6,
                        delay: 0.1,
                        times: [0, 0.71, 0.87, 1],
                        ease: "easeOut",
                      }
                    : { duration: 0.55, delay: 0.7, ease: "easeOut" }
              }
            >
              <Image
                src="/ekusid-mark-glow.webp"
                alt=""
                width={760}
                height={928}
                priority
                className="h-[22rem] w-auto sm:h-[23rem]"
              />
            </motion.div>
            {!reduced && variant === 2 && (
              <motion.span
                className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald to-transparent shadow-[0_0_14px_rgba(18,184,134,0.95)]"
                initial={{ top: "2%", opacity: 0 }}
                animate={{ top: "98%", opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 0.55,
                  delay: 0.7,
                  ease: "easeInOut",
                  times: [0, 0.15, 0.85, 1],
                }}
              />
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05, ease: EASE }}
            className="mt-7 text-sm font-medium tracking-[0.5em] text-white/70"
          >
            株式会社
          </motion.p>

          <h2
            aria-label="Ekusid"
            className="mt-2 min-h-[1.1em] font-display text-6xl font-semibold tracking-wide text-white sm:text-7xl"
          >
            <span aria-hidden="true">{scrambled}</span>
          </h2>

          <motion.span
            className="mt-8 block h-[2px] w-52 bg-gradient-to-r from-emerald via-emerald to-sky-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: reduced ? 0.2 : 1.1, delay: 1.5, ease: EASE }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.8 }}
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
