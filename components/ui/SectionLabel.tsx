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
