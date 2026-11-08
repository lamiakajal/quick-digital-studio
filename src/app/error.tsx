"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Route-level error boundary: a friendly message, a retry button and a way home. */
export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blush/60 to-surface px-6 pt-24 text-center">
      <p aria-hidden="true" className="animate-float text-7xl font-bold text-coral sm:text-8xl">
        Oops!
      </p>
      <h1 className="mt-6 text-2xl font-bold text-ink sm:text-3xl">Something went wrong</h1>
      <p className="mt-3 max-w-md text-ink-soft">An unexpected error occurred. Please try again.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="cursor-pointer rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:bg-brand-dark active:scale-95"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border-2 border-ink/15 bg-card px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
