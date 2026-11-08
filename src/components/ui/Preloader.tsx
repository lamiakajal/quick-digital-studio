"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const MIN_VISIBLE_MS = 1400; // long enough to enjoy the animation, short enough to never annoy
const MAX_WAIT_MS = 5000; // never keep visitors waiting on a slow asset
const FADE_OUT_MS = 600; // must match the duration-[600ms] class below

type Phase = "loading" | "leaving" | "gone";

function statusFor(progress: number): string {
  if (progress < 30) return "Warming up";
  if (progress < 65) return "Loading assets";
  if (progress < 95) return "Polishing pixels";
  return "Ready";
}

/**
 * Full-screen loader with a percentage counter and a striped loading bar.
 * It is part of the server HTML, so it covers the page from the first paint.
 * The number eases towards 90% while the page loads and jumps to 100% when the
 * browser reports that everything finished loading.
 */
export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    const startedAt = performance.now();
    const timers: ReturnType<typeof setTimeout>[] = [];
    let frame = 0;
    let value = 0;
    let loaded = document.readyState === "complete";
    let finished = false;

    const onLoad = () => {
      loaded = true;
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    const tick = (now: number) => {
      const elapsed = now - startedAt;
      const ready = (loaded && elapsed >= MIN_VISIBLE_MS) || elapsed >= MAX_WAIT_MS;
      // While loading, creep towards 90%. Once ready, run to 100%.
      const target = ready ? 100 : Math.min(90, (elapsed / MIN_VISIBLE_MS) * 90);
      value += (target - value) * (ready ? 0.2 : 0.08);

      const rounded = ready && value > 99.4 ? 100 : Math.floor(value);
      setProgress(rounded);

      if (rounded >= 100 && !finished) {
        finished = true;
        timers.push(
          setTimeout(() => {
            setPhase("leaving");
            timers.push(setTimeout(() => setPhase("gone"), FADE_OUT_MS));
          }, 350)
        );
        return; // stop the animation loop
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`preloader fixed inset-0 z-[2000] flex flex-col items-center justify-center overflow-hidden bg-surface transition-all duration-[600ms] ease-out ${
        phase === "leaving" ? "pointer-events-none -translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      {/* Decorative drifting glows */}
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        style={{ animationDelay: "-9s" }}
        className="animate-drift pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-coral/15 blur-3xl"
      />

      <div className="relative flex w-full max-w-sm flex-col items-center px-8">
        <div className="animate-float mb-10">
          <Logo className="h-12" />
        </div>

        <p className="text-6xl font-bold tabular-nums text-ink sm:text-7xl" aria-hidden="true">
          {progress}
          <span className="text-brand">%</span>
        </p>

        {/* Loading bar */}
        <div className="mt-8 h-3 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className="bar-stripes gradient-bar relative h-full rounded-full"
            style={{ width: `${progress}%`, transition: "width 0.12s linear" }}
          />
        </div>

        <p className="mt-5 text-sm font-medium tracking-wide text-ink-soft">{statusFor(progress)}…</p>
        <span className="sr-only">Loading, {progress} percent</span>
      </div>
    </div>
  );
}
