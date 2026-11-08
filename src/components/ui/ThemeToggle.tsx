"use client";

import { useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { applyTheme, readStoredTheme } from "../../lib/theme";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Animated light / dark switch. A sun thumb slides to the right and turns into a moon
 * while twinkling stars appear. Only CSS (the `dark:` variant) draws the state, so there
 * is nothing to hydrate and no flash. Without a saved choice the page follows the system.
 */
export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  // Follow the operating system live, as long as the visitor never picked a theme
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme() === null) applyTheme(event.matches ? "dark" : "light", { persist: false });
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark");
    applyTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      className={`group relative h-9 w-[4.5rem] shrink-0 cursor-pointer overflow-hidden rounded-full border border-ink/10 bg-gradient-to-r from-sky-300 to-sky-200 shadow-inner transition-all duration-500 hover:scale-105 active:scale-95 dark:from-[#0d1b3d] dark:to-[#1b2a55] ${className}`}
    >
      {/* Stars (dark mode only) */}
      <span aria-hidden="true" className="absolute inset-0 opacity-0 transition-opacity duration-500 dark:opacity-100">
        <span className="animate-twinkle absolute left-2.5 top-2 h-1 w-1 rounded-full bg-white" />
        <span style={{ animationDelay: "0.8s" }} className="animate-twinkle absolute left-5 top-5 h-0.5 w-0.5 rounded-full bg-white" />
        <span style={{ animationDelay: "1.6s" }} className="animate-twinkle absolute left-3.5 top-6 h-1 w-1 rounded-full bg-white/80" />
      </span>

      {/* Cloud (light mode only) */}
      <span
        aria-hidden="true"
        className="absolute bottom-1.5 right-2.5 h-2 w-5 rounded-full bg-white/80 transition-all duration-500 dark:translate-y-4 dark:opacity-0"
      />

      {/* Sliding thumb: a sun that rolls over into a moon */}
      <span
        aria-hidden="true"
        className="absolute left-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-400 text-white shadow-md shadow-orange-500/40 transition-all duration-500 ease-out group-hover:-rotate-12 dark:translate-x-[2.25rem] dark:from-slate-100 dark:to-slate-300 dark:text-slate-700 dark:shadow-slate-900/50"
      >
        <FaSun className="absolute h-3.5 w-3.5 transition-all duration-500 dark:rotate-90 dark:scale-0 dark:opacity-0" />
        <FaMoon className="absolute h-3.5 w-3.5 -rotate-90 scale-0 opacity-0 transition-all duration-500 dark:rotate-0 dark:scale-100 dark:opacity-100" />
      </span>
    </button>
  );
}
