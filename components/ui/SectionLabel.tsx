interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${className}`}>
      <span className="w-6 h-px bg-emerald" />
      <span className="text-emerald text-xs font-medium tracking-[0.15em] uppercase">
        {children}
      </span>
    </div>
  );
}

interface SectionHeadProps {
  /** Large English display word, e.g. "Services" */
  en: string;
  /** Small Japanese label shown beside it, e.g. "サービス" */
  ja: string;
  dark?: boolean;
  className?: string;
}

/**
 * Two-layer section heading: oversized English type as the design
 * element, with the Japanese label kept small beside it.
 */
export function SectionHead({ en, ja, dark = false, className = "" }: SectionHeadProps) {
  return (
    <div className={`flex flex-wrap items-end gap-x-8 gap-y-3 ${className}`}>
      <span
        className={`font-display text-6xl sm:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {en}
      </span>
      <span className="flex items-center gap-3 pb-2 lg:pb-3">
        <span className="w-8 h-px bg-emerald" />
        <span
          className={`text-sm font-medium tracking-[0.2em] ${
            dark ? "text-white/70" : "text-text-gray"
          }`}
        >
          {ja}
        </span>
      </span>
    </div>
  );
}
