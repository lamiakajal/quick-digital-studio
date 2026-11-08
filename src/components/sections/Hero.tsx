import Image from "next/image";
import ButtonLink from "../ui/ButtonLink";
import RotatingWords from "../ui/RotatingWords";
import { FaBolt, FaCheckCircle, FaShieldAlt } from "react-icons/fa";

const rotatingWords = ["online business", "brand", "startup", "big idea"];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-light/60 via-surface to-surface pb-10 pt-32 sm:pt-36 lg:pt-40">
      {/* Dotted grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(var(--grid-dot) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "linear-gradient(180deg, #000 0%, transparent 80%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, transparent 80%)",
        }}
      />

      {/* Drifting colour blobs */}
      <div aria-hidden="true" className="animate-drift pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand/20 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
      <div
        aria-hidden="true"
        style={{ animationDelay: "-6s" }}
        className="animate-drift pointer-events-none absolute -right-28 top-40 h-72 w-72 rounded-full bg-coral/20 blur-3xl sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: "-12s" }}
        className="animate-drift pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#7a5cff]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span
            style={{ animationDelay: "0.05s" }}
            className="animate-hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-card/80 px-4 py-1.5 text-xs font-semibold text-brand shadow-sm backdrop-blur sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
            </span>
            Digital studio by Lamia Kajal
          </span>

          <h1
            style={{ animationDelay: "0.2s" }}
            className="animate-hero-in text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            It&apos;s time to amplify your
            <br />
            <RotatingWords words={rotatingWords} className="text-gradient-flow" />
          </h1>

          <p
            style={{ animationDelay: "0.35s" }}
            className="animate-hero-in mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            Fast, accessible and beautifully animated websites with a real backend. Designed, built and launched
            with care, so your ideas reach the people who need them.
          </p>

          <div
            style={{ animationDelay: "0.5s" }}
            className="animate-hero-in mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <ButtonLink href="/#contact" arrow>
              Start your project
            </ButtonLink>
            <ButtonLink href="/#work" variant="ghost" shimmerDelay="1.4s">
              See our work
            </ButtonLink>
          </div>
        </div>

        {/* Illustration with floating chips */}
        <div style={{ animationDelay: "0.65s" }} className="animate-hero-in relative mx-auto mt-14 max-w-3xl sm:mt-16">
          <div aria-hidden="true" className="pulse-ring absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-72 sm:w-72" />
          <Image
            src="/images/banner.svg"
            alt="Illustration of a designer working at a desk beside a bookshelf"
            width={882}
            height={779}
            unoptimized
            priority
            className="animate-float-slow relative mx-auto h-auto w-full max-w-xl dark:rounded-[2rem] dark:bg-slate-100/95 dark:p-6 dark:shadow-2xl dark:shadow-black/40"
          />

          <div className="animate-float-tilt absolute -left-1 top-6 hidden items-center gap-2 rounded-2xl bg-card px-4 py-3 text-sm font-semibold text-ink shadow-xl shadow-shade/10 sm:flex lg:-left-10">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-mint text-emerald-600">
              <FaCheckCircle aria-hidden="true" className="h-4 w-4" />
            </span>
            Launched on time
          </div>
          <div
            style={{ animationDelay: "-2s" }}
            className="animate-float-tilt absolute -right-1 top-24 hidden items-center gap-2 rounded-2xl bg-card px-4 py-3 text-sm font-semibold text-ink shadow-xl shadow-shade/10 sm:flex lg:-right-10"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-peach text-amber-500">
              <FaBolt aria-hidden="true" className="h-4 w-4" />
            </span>
            98+ speed score
          </div>
          <div
            style={{ animationDelay: "-4s" }}
            className="animate-float-tilt absolute bottom-10 left-2 hidden items-center gap-2 rounded-2xl bg-card px-4 py-3 text-sm font-semibold text-ink shadow-xl shadow-shade/10 md:flex lg:left-4"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-light text-brand">
              <FaShieldAlt aria-hidden="true" className="h-4 w-4" />
            </span>
            Secure by design
          </div>
        </div>
      </div>
    </section>
  );
}
