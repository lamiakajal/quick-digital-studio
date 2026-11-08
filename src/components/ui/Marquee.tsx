interface MarqueeProps {
  items: string[];
}

/** Endless horizontally scrolling list. The items are rendered twice for a seamless loop. */
export default function Marquee({ items }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div
      className="marquee relative overflow-hidden py-2"
      style={{
        maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <ul className="marquee-track gap-4">
        {doubled.map((item, index) => (
          <li
            key={`${item}-${index}`}
            // The second copy is decoration only
            aria-hidden={index >= items.length}
            className="mx-2 shrink-0 rounded-full border border-ink/10 bg-white px-6 py-2.5 text-sm font-semibold text-ink-soft shadow-sm transition-colors hover:border-brand hover:text-brand"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
