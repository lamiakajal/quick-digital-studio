# Animation Guide

All animation lives in `src/app/globals.css` and a handful of small client components.

| Effect | Where | How |
| ------ | ----- | --- |
| Loading screen with percentage | `ui/Preloader.tsx` | `requestAnimationFrame` eases a number towards 90% and runs to 100% when the page has loaded |
| Route loading bar | `ui/RouteProgress.tsx` | starts on internal link clicks, finishes when `usePathname()` changes |
| Scroll progress bar | `ui/ScrollProgress.tsx` | one transform updated through a ref, no React re-renders |
| Back-to-top ring | `ui/BackToTop.tsx` | SVG `stroke-dashoffset` follows the scroll position |
| Typed headline | `ui/RotatingWords.tsx` | timeout state machine: type, pause, delete, next word |
| Count-up numbers | `ui/Counter.tsx` | starts when the element enters the viewport |
| Scroll reveal | `ui/Reveal.tsx` | `IntersectionObserver` adds `.is-visible` once |
| 3D tilt cards | `ui/TiltCard.tsx` | CSS variables set from pointer position |
| Marquee | `ui/Marquee.tsx` | the list is rendered twice and translated by -50% |
| Floating, drifting, bobbing, spinning | CSS classes `.animate-*` | `@keyframes` using transform only |
| Testimonials timer | `sections/Testimonials.tsx` | the CSS animation `onAnimationEnd` moves to the next slide |
| Footer waves | `sections/Footer.tsx` | two SVG paths sliding sideways in a seamless loop |

## Rules

- Animate only `transform`, `opacity` or `background-position` (GPU friendly).
- Every new loop must work with `prefers-reduced-motion`: the global media query at the end of `globals.css` already
  shortens animations, but JavaScript-driven effects need their own check.
- Prefer CSS over JavaScript. Use state only when the UI really has to react to it.
