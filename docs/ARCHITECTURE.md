# Architecture

## Overview

```text
Browser ──► Next.js App Router (React Server + Client Components)
               │
               ├─ Pages & sections ........ src/app, src/components
               ├─ REST API ................ src/app/api/**/route.ts
               └─ Backend helpers ......... src/lib
                         │
                         ▼
                 Store interface ──► MongoDB (production)
                                  └► JSON files (development fallback)
```

## Front end

- **Server components by default.** Only pieces that need the browser (animations driven by scroll, forms,
  carousels) are client components and marked with `"use client"`.
- **Design tokens** live in `src/app/globals.css` (`@theme`), so Tailwind generates classes such as `bg-brand` and
  `text-ink`.
- **Animations are CSS first.** Loops are plain `@keyframes` that only change `transform`, `opacity` or
  `background-position`. JavaScript is used only where state is needed (typing effect, counters, preloader percentage).
- **Reduced motion:** one media query switches animations and transitions off for visitors who ask for it.

## Back end

Every route handler follows the same pipeline:

1. `assertSameOrigin` - block cross-site browser requests.
2. `enforceWriteLimit` - per-IP rate limit.
3. `readJson` - size and content-type checks.
4. A validator from `src/lib/validators.ts` - returns typed data or field errors.
5. The `Store` - saves or reads data.
6. `withErrorHandling` turns thrown `HttpError`s into JSON and hides unexpected errors.

### The Store interface

`src/lib/store/types.ts` defines `Store` (`insert`, `list`, `count`, `findOne`, `insertUnique`, `update`, `remove`).

| Implementation | File | Used when |
| -------------- | ---- | --------- |
| MongoDB | `mongoStore.ts` and `mongoClient.ts` | `MONGODB_URI` is set |
| JSON files | `fileStore.ts` | `MONGODB_URI` is empty |

`getStore()` in `src/lib/store/index.ts` picks one and caches it. Both pass the same contract tests in
`tests/store.test.ts`, so they behave identically. To support another database, implement `Store` and return it
from `createStore()`.

## Testing

Tests use Node's built-in runner through `tsx`. The MongoDB store is tested against an in-memory fake database
(`tests/helpers/fakeMongo.ts`), so no real database is required.
