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
- **Light and dark mode** with an animated sun/moon switch, a hand-picked dark palette, no flash on load and automatic following of the system setting. See [docs/THEMING.md](docs/THEMING.md).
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

- 40 automated tests (Node's test runner with `tsx`), ESLint, strict type checking and a GitHub Actions pipeline.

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

---

## 🚀 Getting Started

**Requirements:** Node.js 22 or newer (`nvm use` reads `.nvmrc`).

```bash
# 1. Clone the repository
git clone https://github.com/lamiakajal/quick-digital-studio.git
cd quick-digital-studio

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local

# 4. Generate a secret for the admin API and paste it into .env.local
npm run keygen

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without `MONGODB_URI` the app stores data in `./.data`.

### Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint the code with ESLint |
| `npm run typecheck` | Check the types with TypeScript |
| `npm test` | Run the unit and API tests |
| `npm run keygen` | Print a random secret for `ADMIN_API_KEY` |

### Environment variables

| Variable | Required | Description |
| -------- | -------- | ----------- |
| `NEXT_PUBLIC_SITE_URL` | recommended | Public URL (canonical links, sitemap, Open Graph). Defaults to `https://lamiakajal.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | recommended | Email shown on the page |
| `MONGODB_URI` | production | MongoDB connection string. Empty = JSON-file fallback |
| `MONGODB_DB` | optional | Database name (default `quick`) |
| `ADMIN_API_KEY` | for admin API | Secret sent in the `x-api-key` header |
| `GOOGLE_SITE_VERIFICATION` | optional | Google Search Console token |
| `RATE_LIMIT_MAX` | optional | Write requests per minute per IP (default `5`) |
| `DATA_DIR` | optional | Folder of the JSON fallback store |

---

## 📡 API

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | `/api/health` | Health check and active storage |
| GET | `/api/projects` | Case studies (`?category=web\|app\|brand`) |
| GET | `/api/testimonials` | Client reviews |
| GET | `/api/faqs` | Frequently asked questions |
| POST | `/api/contact` | Save a contact message |
| POST | `/api/newsletter` | Subscribe an email |
| GET | `/api/admin/messages` | List messages 🔒 |
| PATCH / DELETE | `/api/admin/messages/:id` | Update status or delete a message 🔒 |
| GET | `/api/admin/subscribers` | List subscribers 🔒 |
| GET | `/api/admin/stats` | Totals 🔒 |

🔒 = requires the `x-api-key` header. Details and examples: [docs/API.md](docs/API.md).

---

## 📂 Project Structure

```text
quick-digital-studio/
├── .github/                   # CI workflow, issue and pull request templates
├── docs/                      # Architecture, API, deployment, MongoDB, SEO, animation and theming guides
├── public/                    # Illustrations, logo and Open Graph image
├── scripts/                   # Helper scripts (admin key generator)
├── src/
│   ├── app/
│   │   ├── api/               # REST endpoints (route handlers)
│   │   ├── layout.tsx         # Root layout: metadata, preloader, progress bars, navbar, footer
│   │   ├── page.tsx           # Home page
│   │   ├── privacy/           # Privacy policy page
│   │   ├── globals.css        # Design tokens, keyframes and utilities
│   │   └── not-found.tsx, error.tsx, global-error.tsx, robots.ts, sitemap.ts, manifest.ts
│   ├── components/
│   │   ├── sections/          # Navbar, Hero, Features, Process, Work, ..., Footer
│   │   ├── ui/                # Preloader, Reveal, Counter, Marquee, TiltCard, ...
│   │   └── seo/               # JSON-LD structured data
│   ├── data/                  # Typed content (projects, FAQs, testimonials, ...)
│   ├── lib/                   # Backend helpers: store, validators, rate limit, auth
│   └── types/                 # Shared TypeScript types
└── tests/                     # Unit and API tests
```

More detail: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## 🔎 SEO for "Lamia Kajal"

The site is prepared so that people searching for **Lamia Kajal** can find it: the name appears in titles, metadata, structured data, the About section and the footer (with `rel="author"`). Rankings also need a few steps outside the code, such as Search Console verification and links from your profiles. Follow the checklist in [docs/SEO.md](docs/SEO.md).

---

## ☁️ Deployment

Deploy on [Vercel](https://vercel.com), add the environment variables, and connect your domain. For production use **MongoDB Atlas**: see [docs/MONGODB.md](docs/MONGODB.md) and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) first. To report a security problem, see [SECURITY.md](SECURITY.md).

---

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

**Designed & developed by [Lamia Kajal](https://github.com/lamiakajal)**

</div>
