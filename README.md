<div align="center">

<img src="public/images/logo.svg" alt="Quick." width="140" />

# Quick. Digital Studio

**An animated, responsive, full-stack website built with Next.js, TypeScript, Tailwind CSS and MongoDB.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![CI](https://img.shields.io/github/actions/workflow/status/lamiakajal/quick-digital-studio/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/lamiakajal/quick-digital-studio/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[Live site](https://lamiakajal.com) · [Report a bug](https://github.com/lamiakajal/quick-digital-studio/issues/new?template=bug_report.md) · [Request a feature](https://github.com/lamiakajal/quick-digital-studio/issues/new?template=feature_request.md)

</div>

Designed and developed by **[Lamia Kajal](https://github.com/lamiakajal)** · [lamiakajal.com](https://lamiakajal.com)

---

## ✨ Features

**Experience**

- **Loading screen with a live percentage** and a striped progress bar when the site opens.
- **Route loading bar** at the top of the screen while navigating between pages.
- **Animated scroll progress bar** (flowing gradient with a glowing head), a gradient scrollbar and a back-to-top button with a circular progress ring.
- **Loop animations everywhere:** typed hero headline, floating illustrations and chips, drifting blobs, marquee of technologies, pulsing icon rings, shimmering buttons, bobbing icons, spinning orbits and animated footer waves.
- Scroll-reveal entrances, count-up statistics, 3D tilt cards, filterable project grid, swipeable testimonials carousel and a smooth FAQ accordion.
- Fully responsive for phones, tablets, laptops and ultra-wide screens. Animations switch off for visitors who prefer reduced motion.
- Custom, animated **404 page** with "Back to home" and "Go back" buttons, plus friendly error pages.

**Sections:** Hero · Tech marquee · Stats · Features · Process · Work · Testimonials · About · FAQ · Call to action · Contact · Footer · Privacy policy

**Full-stack**

- TypeScript everywhere, with strict mode.
- REST API built with Next.js route handlers: contact form, newsletter, public content and protected admin endpoints.
- **MongoDB** storage (with a zero-setup JSON-file fallback for development).
- Validation and sanitising, honeypot spam trap, per-IP rate limiting, same-origin check, request size limits and security headers.

**SEO**

- Rich metadata, canonical URL, Open Graph and Twitter cards, `sitemap.xml`, `robots.txt`, web manifest and **JSON-LD structured data** (Person, WebSite, ProfessionalService, WebPage, FAQPage). See [docs/SEO.md](docs/SEO.md).

**Quality**

- 36 automated tests (Node's test runner with `tsx`), ESLint, strict type checking and a GitHub Actions pipeline.

---

## 🛠️ Tech Stack

| Area | Technology |
| ---- | ---------- |
| Framework | Next.js 16 (App Router) and React 19 with React Compiler |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 and custom CSS keyframes |
| Database | MongoDB (official driver), JSON-file fallback |
| Icons | React Icons |
| Tests | `node:test` and `tsx` |
| CI/CD | GitHub Actions and Vercel |

