"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Scroll-triggered fade-up with a long, soft ease (TriOrb-like restraint). */
export function Reveal({ children, className = "", delay = 0, y = 36 }: RevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface LineRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** When set, the reveal is driven by this flag instead of in-view detection (e.g. after an intro loader). */
  active?: boolean;
}

/** Headline line that rises from behind a mask, one line at a time. */
export function LineReveal({ children, className = "", delay = 0, active }: LineRevealProps) {
  const reduced = useReducedMotion();
  // The in-view observer must sit on the mask (outer) element: the inner
  // line starts fully clipped, so observing it directly would never fire.
  const trigger =
    active === undefined
      ? { whileInView: "visible" as const, viewport: { once: true } }
      : { animate: active ? ("visible" as const) : ("hidden" as const) };
  return (
    <motion.span
      className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}
      initial="hidden"
      {...trigger}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: reduced ? { opacity: 0 } : { y: "112%" },
          visible: reduced
            ? { opacity: 1, transition: { duration: 0.6, delay } }
            : { y: "0%", transition: { duration: 1, delay, ease: EASE } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Total vertical travel in px across the section's pass through the viewport. */
  amount?: number;
}

/** Scroll-linked parallax wrapper. Put inside an overflow-hidden frame for images. */
export function Parallax({ children, className = "", amount = 48 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  const y = useSpring(rawY, { stiffness: 55, damping: 20, mass: 0.6 });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

interface ClipRevealProps {
  children: ReactNode;
  className?: string;
}

/** Photo frame that opens up with a circular clip as it scrolls into view. */
export function ClipReveal({ children, className = "" }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.3"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 60, damping: 22, mass: 0.6 });
  const clipPath = useTransform(
    progress,
    [0, 1],
    ["circle(26% at 50% 50%)", "circle(75% at 50% 50%)"]
  );

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ clipPath }} className={className}>
      {children}
    </motion.div>
  );
}

interface SlideRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Horizontal slide-in used for oversized section headings. */
export function SlideReveal({ children, className = "", delay = 0 }: SlideRevealProps) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, x: -56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface DriftProps {
  children: ReactNode;
  className?: string;
  /** Horizontal travel in px (watermark type drifting sideways while scrolling). */
  amount?: number;
}

/** Horizontal drift for oversized background type. */
export function Drift({ children, className = "", amount = 60 }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawX = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  const x = useSpring(rawX, { stiffness: 55, damping: 20, mass: 0.6 });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <motion.div style={{ x }} className="whitespace-nowrap">
        {children}
      </motion.div>
    </div>
  );
}
