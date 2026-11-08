import type { Metadata } from "next";
import Link from "next/link";
import ButtonLink from "../components/ui/ButtonLink";
import GoBackButton from "../components/ui/GoBackButton";

export const metadata: Metadata = {
  title: "404 - Page not found",
  description: "The page you are looking for does not exist or has been moved.",
};

// Shortcuts to the most useful sections of the home page
const quickLinks = [
  { label: "Features", href: "/#features" },
  { label: "Our work", href: "/#work" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-brand-light/60 to-surface px-6 pb-16 pt-32 text-center">
      {/* Decorative drifting blobs and twinkling dots */}
      <div aria-hidden="true" className="animate-drift pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-brand/20 blur-3xl" />
      <div aria-hidden="true" style={{ animationDelay: "-9s" }} className="animate-drift pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
      {[...Array(12).keys()].map((n) => (
        <span
          key={n}
          aria-hidden="true"
          style={{ left: `${(n * 41 + 9) % 100}%`, top: `${(n * 23 + 5) % 100}%`, animationDelay: `${(n % 6) * 0.5}s` }}
          className="animate-twinkle pointer-events-none absolute h-2 w-2 rounded-full bg-brand/50"
        />
      ))}

      {/* The big 404: the zero is a planet with an orbiting moon */}
      <div aria-hidden="true" className="relative flex items-center justify-center gap-2 sm:gap-4">
        <span className="animate-float animate-glitch text-8xl font-bold text-ink sm:text-[10rem]">4</span>
        <span
          style={{ animationDelay: "-2s" }}
          className="animate-float relative flex h-24 w-24 items-center justify-center sm:h-40 sm:w-40"
        >
          <span className="animate-spin-slow absolute inset-0 rounded-full border-[6px] border-dashed border-brand/60 sm:border-[10px]" />
          <span className="absolute inset-3 rounded-full bg-gradient-to-br from-brand to-[#7a5cff] shadow-2xl shadow-brand/40 sm:inset-5" />
          <span className="animate-spin-reverse absolute inset-0">
            <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-coral shadow-lg shadow-coral/50 sm:h-6 sm:w-6" />
          </span>
        </span>
        <span style={{ animationDelay: "-4s" }} className="animate-float animate-glitch text-8xl font-bold text-ink sm:text-[10rem]">
          4
        </span>
      </div>

      <h1 className="relative mt-8 text-2xl font-bold text-ink sm:text-4xl">Oops! This page is not valid</h1>
      <p className="relative mt-3 max-w-md text-ink-soft">
        Error 404: the page you are looking for does not exist, was moved, or the address was typed incorrectly.
      </p>

      <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
        <ButtonLink href="/" arrow>
          Back to home
        </ButtonLink>
        <GoBackButton />
      </div>

      <nav aria-label="Helpful links" className="relative mt-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-ink-soft">Or jump straight to</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {quickLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-semibold text-ink underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
