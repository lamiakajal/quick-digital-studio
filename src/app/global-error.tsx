"use client";

import "./globals.css";

interface GlobalErrorProps {
  reset: () => void;
}

/**
 * Last-resort error page. It replaces the root layout, so it must render its
 * own <html> and <body>. (Route-level errors are handled by error.tsx.)
 */
export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 text-center font-sans">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">Something went seriously wrong</h1>
        <p className="mt-3 max-w-md text-ink-soft">The application hit an unexpected error. Please try again.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="cursor-pointer rounded-full bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Try again
          </button>
          {/* A plain link on purpose: it reloads everything from the server */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="rounded-full border-2 border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Back to home
          </a>
        </div>
      </body>
    </html>
  );
}
