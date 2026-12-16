import { ReactNode } from "react";
import { Drift, LineReveal, Reveal } from "@/components/ui/Motion";
import HeroPhoto from "@/components/ui/HeroPhoto";

interface PageHeroProps {
  /** Small English label shown above the title, e.g. "Services" */
  label: string;
  /** Oversized outline word anchored to the hero's lower right, e.g. "Services" */
  ghost: string;
  /** Background photo path */
  image: string;
  /** Optional portrait-cropped photo variant for small screens */
  mobileImage?: string;
  /** Tailwind object-position class for the photo */
  imagePosition?: string;
  /** Title lines, one LineReveal per entry */
  title: ReactNode[];
  lead?: string;
  /** Shorter hero for list pages such as the blog index */
  compact?: boolean;
}

/**
 * Shared subpage hero in the TOP page's design language:
 * navy photo band, masked line reveals, and an outline ghost word.
 */
export default function PageHero({
  label,
  ghost,
  image,
  mobileImage,
  imagePosition = "object-center",
  title,
  lead,
  compact = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white">
      {/* Background photo with parallax + navy washes */}
      <div className="absolute inset-0" aria-hidden="true">
        <HeroPhoto src={image} mobileSrc={mobileImage} position={imagePosition} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy/70 to-navy/25" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-deep/90 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy-deep/60 to-transparent" />
      </div>

      {/* Ghost word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 right-0 z-[5] select-none lg:-bottom-6"
      >
        <Drift amount={36}>
          <span className="font-display text-outline-white block pr-4 text-[19vw] font-semibold uppercase leading-none tracking-tight lg:pr-10 lg:text-[170px]">
            {ghost}
          </span>
        </Drift>
      </div>

      {/* Content */}
      <div
        className={`container-base relative z-10 flex flex-col justify-end pt-32 sm:pt-40 ${
          compact ? "min-h-[440px] pb-24 lg:min-h-[480px]" : "min-h-[540px] pb-24 lg:min-h-[600px]"
        }`}
      >
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-emerald" />
            <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-emerald">
              {label}
            </span>
          </div>
        </Reveal>

        <h1 className="mb-6 text-[clamp(32px,6.5vw,64px)] font-bold leading-[1.18] tracking-tight">
          {title.map((line, i) => (
            <LineReveal key={i} delay={0.08 + i * 0.13}>
              {line}
            </LineReveal>
          ))}
        </h1>

        {lead && (
          <Reveal delay={0.35}>
            <p className="max-w-xl text-base leading-[1.9] text-white/70 lg:text-lg">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

interface GhostTextProps {
  word: string;
  tone?: "white" | "navy";
  className?: string;
}

/**
 * Oversized outline word drifting sideways behind a section's content.
 * Place inside a `relative overflow-hidden` section.
 */
export function GhostText({ word, tone = "navy", className = "" }: GhostTextProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
    >
      <Drift amount={50}>
        <span
          className={`font-display block text-[20vw] font-semibold uppercase leading-none tracking-tight lg:text-[190px] ${
            tone === "white" ? "text-outline-white" : "text-outline-navy"
          }`}
        >
          {word}
        </span>
      </Drift>
    </div>
  );
}
