import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { FaArrowRight } from "react-icons/fa";

type Variant = "primary" | "ghost" | "white";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Show an arrow that nudges to the right in a loop. */
  arrow?: boolean;
  className?: string;
  shimmerDelay?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-lg shadow-brand/30 hover:bg-brand-dark hover:shadow-brand/50",
  ghost: "border-2 border-ink/15 bg-card text-ink hover:border-brand hover:text-brand",
  // Always white with navy text: it sits on the blue gradient banner in both themes
  white: "bg-white text-[#0f2656] shadow-lg shadow-black/10 hover:bg-white/90",
};

/** Rounded call-to-action link with a looping light sweep and an arrow. */
export default function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
  shimmerDelay = "0s",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      style={{ "--shimmer-delay": shimmerDelay } as CSSProperties}
      className={`shimmer group relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${variants[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {arrow && <FaArrowRight aria-hidden="true" className="animate-nudge relative z-10 h-3.5 w-3.5" />}
    </Link>
  );
}
