const words = [
  { text: "Real Estate", outline: false },
  { text: "×", outline: false },
  { text: "Technology", outline: true },
  { text: "AI Support", outline: true },
  { text: "×", outline: false },
  { text: "SNS Marketing", outline: false },
];

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {words.map((word, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`font-display text-[clamp(30px,4.6vw,58px)] font-semibold uppercase leading-none tracking-tight ${
              word.outline ? "text-outline-white" : "text-white/85"
            }`}
          >
            {word.text}
          </span>
          <span className="mx-8 h-2 w-2 shrink-0 rounded-full bg-emerald lg:mx-12" />
        </span>
      ))}
    </div>
  );
}

/** Slowly scrolling display-type strip that bridges the hero and the content. */
export default function Marquee() {
  return (
    <div className="overflow-hidden border-t border-white/10 bg-navy-deep py-6 lg:py-8">
      <div className="marquee-track flex w-max">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  );
}
