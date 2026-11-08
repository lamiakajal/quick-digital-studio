# Theming: Light and Dark Mode

The site has a light and a dark theme. The visitor can switch with the animated sun/moon button in the navbar.

## How it works

| Piece | File | What it does |
| ----- | ---- | ------------ |
| Inline init script | `src/lib/theme.ts` (`themeInitScript`) | Runs in `<head>` before the first paint, reads the saved choice (or the system preference) and sets the `dark` class on `<html>`. This is why the page never flashes the wrong colours |
| Helpers | `src/lib/theme.ts` | `applyTheme()` switches the class, saves the choice in `localStorage` (key `quick-theme`) and fades the colours; `readStoredTheme()` reads it |
| Toggle button | `src/components/ui/ThemeToggle.tsx` | Draws both states with the Tailwind `dark:` variant, so it needs no state. While the visitor never chose a theme it follows the operating system live |
| Dark variant | `src/app/globals.css` | `@custom-variant dark (&:where(.dark, .dark *))` makes `dark:` classes depend on the `.dark` class |
| Palette | `src/app/globals.css` | Colour variables are redefined inside `.dark { ... }` |

## Semantic colours

Instead of a fixed white, components use colours that change with the theme:

| Class | Light | Dark | Use for |
| ----- | ----- | ---- | ------- |
| `bg-surface` | `#ffffff` | `#0b1220` | page and section backgrounds |
| `bg-card` | `#ffffff` | `#131d35` | cards, inputs on cards, floating chips |
| `text-ink` | `#0f2656` | `#e8eefc` | main text, borders (`border-ink/10`) |
| `text-ink-soft` | `#46547c` | `#a5b4d8` | secondary text |
| `bg-brand-light` | `#e6f3ff` | `#10244a` | tinted sections and pills |
| `bg-blush` `bg-mint` `bg-peach` `bg-lilac` | pastel | deep tinted | feature cards, badges |
| `bg-night` | `#091a3d` | `#060d1c` | footer and reviews section |
| `shadow-shade/10` | navy | black | soft drop shadows |

`brand` blue and `coral` stay the same in both themes because they already have enough contrast on both.

## Rules for new components

- Never use `bg-white` or `text-ink` assumptions for surfaces: use `bg-surface` or `bg-card`.
- Use `bg-white`, `text-white` and `bg-white/10` only on areas that are dark in **both** themes (footer, reviews, the blue banner).
- Use `shadow-shade/..` instead of `shadow-ink/..` for shadows.
- Artwork with dark details (the SVG illustrations) gets a light plate in dark mode:
  `dark:bg-slate-100/95 dark:p-3 dark:rounded-2xl`.
- Add a `dark:` variant for fixed Tailwind palette colours such as `text-emerald-700`.

## Changing the palette

Edit the `.dark { ... }` block in `src/app/globals.css`. Everything follows automatically.
To start new visitors in dark mode instead of following the system, change the fallback in `themeInitScript`
(`window.matchMedia(...).matches` to `true`).
