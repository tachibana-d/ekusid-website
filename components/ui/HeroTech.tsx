"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * High-tech overlay for the top hero: a fine grid, a circuit trace with
 * flowing dashes and pulsing nodes, a slow scanline sweep and a few
 * drifting particles. Pure decoration — pointer-events disabled, and
 * everything freezes to a faint static grid under reduced motion.
 */

const PARTICLES = [
  { left: "8%", top: "30%", size: 3, duration: 7.5, delay: 0 },
  { left: "16%", top: "62%", size: 2, duration: 6.2, delay: 1.1 },
  { left: "27%", top: "22%", size: 2, duration: 8.4, delay: 0.6 },
  { left: "38%", top: "70%", size: 3, duration: 7.1, delay: 2.0 },
  { left: "52%", top: "18%", size: 2, duration: 6.8, delay: 0.3 },
  { left: "63%", top: "55%", size: 3, duration: 9.0, delay: 1.6 },
  { left: "71%", top: "28%", size: 2, duration: 6.5, delay: 2.4 },
  { left: "82%", top: "66%", size: 3, duration: 7.9, delay: 0.9 },
  { left: "90%", top: "36%", size: 2, duration: 8.8, delay: 1.9 },
  { left: "46%", top: "42%", size: 2, duration: 7.3, delay: 2.8 },
];

const NODES = [
  { cx: 508, cy: 120 },
  { cx: 388, cy: 238 },
  { cx: 508, cy: 356 },
  { cx: 268, cy: 356 },
  { cx: 388, cy: 474 },
  { cx: 508, cy: 592 },
  { cx: 268, cy: 592 },
];

export default function HeroTech({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={active ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1.4, delay: 0.35 }}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Fine grid, drifting one cell to the left on a slow loop */}
      <motion.div
        className="absolute inset-y-0 -left-[72px] right-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(120,200,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,200,255,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 40% 45%, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 40% 45%, black 30%, transparent 78%)",
        }}
        animate={reducedMotion ? undefined : { x: [0, 72] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />

      {/* Circuit trace on the right side: flowing dashes + pulsing nodes */}
      <svg
        className="absolute right-0 top-0 h-full w-[46%] min-w-[340px] opacity-70"
        viewBox="0 0 600 810"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
      >
        <motion.path
          d="M600 120 H508 V238 H388 V356 H508 V474 H388 V592 H508 V810 M388 356 H268 V592 H120"
          stroke="rgba(18,184,134,0.4)"
          strokeWidth="1.5"
          strokeDasharray="7 11"
          animate={reducedMotion ? undefined : { strokeDashoffset: [0, -180] }}
          transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        />
        <path
          d="M600 120 H508 V238 H388 V356 H508 V474 H388 V592 H508 V810 M388 356 H268 V592 H120"
          stroke="rgba(140,220,255,0.14)"
          strokeWidth="1.5"
        />
        {NODES.map((n, i) =>
          reducedMotion ? (
            <circle key={i} cx={n.cx} cy={n.cy} r="3.5" fill="rgba(18,184,134,0.8)" />
          ) : (
            <motion.circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              fill="rgba(18,184,134,0.9)"
              animate={{ r: [3, 5.2, 3], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.45 }}
            />
          ),
        )}
      </svg>

      {/* Scanline sweep */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-x-0 h-28 bg-gradient-to-b from-transparent via-emerald/[0.07] to-transparent"
          animate={{ top: ["-18%", "108%"] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "linear", repeatDelay: 3.5, delay: 1.2 }}
        />
      )}

      {/* Drifting particles */}
      {!reducedMotion &&
        PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-emerald"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -30, 0], opacity: [0.12, 0.65, 0.12] }}
            transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          />
        ))}

      {/* HUD corner ticks */}
      <span className="absolute left-4 top-24 h-5 w-5 border-l border-t border-white/25 lg:left-8" />
      <span className="absolute right-4 top-24 h-5 w-5 border-r border-t border-white/25 lg:right-8" />
      <span className="absolute bottom-5 left-4 h-5 w-5 border-b border-l border-white/25 lg:left-8" />
      <span className="absolute bottom-5 right-4 h-5 w-5 border-b border-r border-white/25 lg:right-8" />
    </motion.div>
  );
}
