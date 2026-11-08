/**
 * Light / dark theme helpers.
 *
 * The chosen theme is stored in localStorage. When nothing is stored, the visitor's
 * operating system preference is used. A tiny inline script (themeInitScript) applies
 * the theme before the first paint, so the page never flashes the wrong colours.
 */

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "quick-theme";

/** Runs in <head> before the page is painted. Keep it small, dependency free and safe. */
export const themeInitScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

/** The theme the visitor chose earlier, or null when they never chose one. */
export function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null; // storage can be blocked (private mode, strict settings)
  }
}

/**
 * Switch the page to `theme`. A short CSS class makes colours fade smoothly
 * instead of jumping. Pass `persist: false` for automatic (system) changes.
 */
export function applyTheme(theme: Theme, options: { persist?: boolean } = {}): void {
  const { persist = true } = options;
  const root = document.documentElement;

  root.classList.add("theme-transition");
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore: the theme still applies for this visit
    }
  }
  window.setTimeout(() => root.classList.remove("theme-transition"), 500);
}
