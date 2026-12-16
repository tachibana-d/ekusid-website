"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * High-tech overlay for the top hero: a fine grid, a circuit trace with
 * flowing dashes, travelling light pulses and pulsing nodes, radar rings,
 * a scanline sweep and drifting particles. Pure decoration —
 * pointer-events disabled, and everything freezes to a faint static
 * grid under reduced motion.
 */

const PARTICLES = [
  { left: "8%", top: "30%", size: 4, duration: 6.5, delay: 0 },
  { left: "16%", top: "62%", size: 3, duration: 5.4, delay: 1.1 },
  { left: "27%", top: "22%", size: 3, duration: 7.2, delay: 0.6 },
  { left: "38%", top: "70%", size: 4, duration: 6.1, delay: 2.0 },
  { left: "52%", top: "18%", size: 3, duration: 5.8, delay: 0.3 },
  { left: "63%", top: "55%", size: 4, duration: 7.6, delay: 1.6 },
  { left: "71%", top: "28%", size: 3, duration: 5.6, delay: 2.4 },
  { left: "82%", top: "66%", size: 4, duration: 6.8, delay: 0.9 },
  { left: "90%", top: "36%", size: 3, duration: 7.4, delay: 1.9 },
  { left: "46%", top: "42%", size: 3, duration: 6.3, delay: 2.8 },
  { left: "12%", top: "82%", size: 3, duration: 6.9, delay: 0.4 },
  { left: "33%", top: "48%", size: 4, duration: 5.9, delay: 1.4 },
  { left: "58%", top: "80%", size: 3, duration: 7.0, delay: 2.2 },
  { left: "76%", top: "12%", size: 4, duration: 6.4, delay: 0.8 },
  { left: "95%", top: "58%", size: 3, duration: 6.0, delay: 1.7 },
  { left: "21%", top: "12%", size: 3, duration: 7.8, delay: 2.6 },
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

const TRACE =
  "M600 120 H508 V238 H388 V356 H508 V474 H388 V592 H508 V810 M388 356 H268 V592 H120";

export default function HeroTech({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={active ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1.2, delay: 0.3 }}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Emerald ambience behind the headline, breathing slowly */}
      {!reducedMotion && (
        <motion.div
          className="absolute left-[-10%] top-[16%] h-[55%] w-[60%] rounded-full bg-emerald/[0.13] blur-3xl"
          animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.12, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Fine grid, drifting one cell to the left on a loop */}
      <motion.div
        className="absolute inset-y-0 -left-[72px] right-0 opacity-80"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(120,200,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,200,255,0.09) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 40% 45%, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 40% 45%, black 30%, transparent 78%)",
        }}
        animate={reducedMotion ? undefined : { x: [0, 72] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />

      {/* Circuit trace on the right side */}
      <svg
        className="absolute right-0 top-0 h-full w-[46%] min-w-[340px] opacity-50 [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_44%,black_64%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,transparent_44%,black_64%)] lg:opacity-90 lg:[mask-image:none] lg:[-webkit-mask-image:none]"
        viewBox="0 0 600 810"
        preserveAspectRatio="xMaxYMid slice"
        fill="none"
      >
        <motion.path
          d={TRACE}
          stroke="rgba(18,184,134,0.55)"
          strokeWidth="2"
          strokeDasharray="7 11"
          animate={reducedMotion ? undefined : { strokeDashoffset: [0, -180] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
        />
        <path d={TRACE} stroke="rgba(140,220,255,0.2)" strokeWidth="2" />
        {/* Light pulses travelling along the trace */}
        {!reducedMotion && (
          <>
            <circle r="5" fill="#5EEAD4">
              <animateMotion dur="7s" repeatCount="indefinite" path={TRACE} />
            </circle>
            <circle r="4" fill="#8Cdcff" opacity="0.9">
              <animateMotion dur="11s" begin="-4s" repeatCount="indefinite" path={TRACE} />
            </circle>
          </>
        )}
        {/* Radar rings expanding from the mid node */}
        {!reducedMotion &&
          [0, 1, 2].map((i) => (
            <motion.circle
              key={`ring-${i}`}
              cx={388}
              cy={356}
              stroke="rgba(18,184,134,0.5)"
              strokeWidth="1.5"
              fill="none"
              animate={{ r: [6, 74], opacity: [0.7, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeOut", delay: i * 1.2 }}
            />
          ))}
        {NODES.map((n, i) =>
          reducedMotion ? (
            <circle key={i} cx={n.cx} cy={n.cy} r="4" fill="rgba(18,184,134,0.85)" />
          ) : (
            <motion.circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              fill="rgba(18,184,134,0.95)"
              animate={{ r: [3.5, 6.5, 3.5], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
            />
          ),
        )}
      </svg>

      {/* Scanline sweep */}
      {!reducedMotion && (
        <motion.div
          className="absolute inset-x-0 h-36 bg-gradient-to-b from-transparent via-emerald/[0.13] to-transparent"
          animate={{ top: ["-20%", "106%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear", repeatDelay: 1.6, delay: 1 }}
        />
      )}

      {/* Drifting particles */}
      {!reducedMotion &&
        PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-emerald"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -48, 0], opacity: [0.15, 0.85, 0.15] }}
            transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          />
        ))}

      {/* HUD corner ticks */}
      <span className="absolute left-4 top-24 h-5 w-5 border-l-2 border-t-2 border-white/40 lg:left-8" />
      <span className="absolute right-4 top-24 h-5 w-5 border-r-2 border-t-2 border-white/40 lg:right-8" />
      <span className="absolute bottom-5 left-4 h-5 w-5 border-b-2 border-l-2 border-white/40 lg:left-8" />
      <span className="absolute bottom-5 right-4 h-5 w-5 border-b-2 border-r-2 border-white/40 lg:right-8" />
    </motion.div>
  );
}
