"use client";

import { useRef, useState } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** "left" only applies from the lg breakpoint up. */
  align?: "center" | "left";
  /** Use "dark" on dark backgrounds. */
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Shared section title: small eyebrow pill + heading + animated underline.
 * The underline sweeps in a loop and stays open while hovered or touched.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const [active, setActive] = useState(false);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const alignment =
    align === "left" ? "items-center text-center lg:items-start lg:text-left" : "items-center text-center";

  const handleTouchStart = () => {
    setActive(true);
    clearTimeout(touchTimer.current);
    // Touch screens have no "mouse leave", so close the underline after a moment
    touchTimer.current = setTimeout(() => setActive(false), 1600);
  };

  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onTouchStart={handleTouchStart}
      className={`flex flex-col ${alignment} ${className}`}
    >
      <span
        className={`mb-4 inline-flex select-none items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest ${
          tone === "dark" ? "bg-white/10 text-white" : "bg-brand-light text-brand"
        }`}
      >
        <span className="animate-twinkle h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {eyebrow}
      </span>

      <div className="relative inline-block">
        <h2
          className={`pb-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-tight ${
            tone === "dark" ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        <span
          aria-hidden="true"
          data-active={active}
          className="heading-underline pointer-events-none absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-brand"
        />
      </div>

      {description && (
        <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed ${tone === "dark" ? "text-white/70" : "text-ink-soft"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
