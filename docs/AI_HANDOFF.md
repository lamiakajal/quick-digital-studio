# AI Handoff: Quick.

> Read this before changing the project. It is the project-specific part of the owner's master handoff.

## 0. Owner and working agreement

- **Owner:** Lamia Kajal. GitHub `lamiakajal`, website `lamiakajal.com`.
- **Language:** she writes in Bengali (often dictated, colloquial). Reply in Bengali. Code, comments, commit messages, README and docs stay in English.
- **She works on Windows (PowerShell, VS Code).** Give copy-paste commands. In PowerShell use `curl.exe` (not `curl`), `Copy-Item`, `Remove-Item`.
- **She wants:** professional, complete, full-stack work; exact files or exact edits; honesty about what was and was not verified.
- **Content rule:** no lorem ipsum and no dummy text. All copy is original English written for the site.
- **Every website is a separate project with its own repo, folder, design and speciality.** They must never look alike.
- **Each finished site is delivered as a zip** (project folder with its `.git` history inside, no remote configured). She unzips it, runs `npm install`, then pushes to a new empty GitHub repo.
- **SEO goal:** searching "Lamia Kajal" or `lamiakajal.com` should surface these projects. All sites carry her name in metadata, JSON-LD (`Person`, `sameAs`), `rel="author"` links, sitemap and robots.
- **Git style:** Conventional Commits, one small real change per commit, one feature per branch merged with `git merge --no-ff` (`Merge branch 'x' into main`), tags `v0.1.0`, `v0.5.0`, `v1.0.0`. Target about 200 commits per project. **Never backdate commits and never invent "Merge pull request #N" messages.**
- **Git identity used in every repo:** `Lamia Kajal <136801889+lamiakajal@users.noreply.github.com>`.

## 1. Environment facts (important for anyone continuing the work)

- The sandbox Claude works in has **no internet**: `npm install` and `next build` cannot run there. Because of this, work is verified in other ways (listed below) and the owner runs `npm install`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` on her computer. **Never claim `next build` passed unless it really ran.**
- Verification methods used: (1) TypeScript compiler with hand-written ambient stubs for packages that are not installed (React, Next, MongoDB/Mongoose), but with the **real Zod types**; (2) tests bundled with esbuild and run with `node --test`; (3) server-side rendering of every page with `react-dom/server`; (4) a **preview harness** that runs the real pages, the real compiled Tailwind CSS (Tailwind 4 core compiler) and the real API route handlers in headless Chromium (Playwright). The harness produced the screenshots, GIFs and the visual QA of Minimo (4 screen sizes x 2 editions, no overflow, no console errors).
- The working folder `/home/claude` can be reset at any time. Only `/mnt/user-data/outputs` survives, and files placed there may be re-encoded (images change), so do git work in `/home/claude/work` and keep zip checkpoints in outputs.
- `git` needs `git config --global --add safe.directory '*'` on mounted folders. Use `git config core.fileMode false` there.
- Google Fonts are loaded with a `<link>` in `layout` (not `next/font/google`) because a build-time font download failed in GitHub Actions. Keep it that way.

## 2. Project index

| # | Project | Folder / repo name | Language | Backend | Status |
| - | ------- | ------------------ | -------- | ------- | ------ |
| 1 | Lucid (SaaS theme landing page) | `lucid-fullstack-landing-page` | JavaScript | Next.js route handlers, JSON-file store, admin API key | delivered (already pushed by the owner) |
| 2 | Quick. (digital studio) | `quick-digital-studio` | TypeScript | Next.js route handlers, Store interface (MongoDB driver or JSON file), admin API key | delivered |
| 3 | Minimo (magazine) | `minimo-journal` | TypeScript | Next.js route handlers, Mongoose, JWT, Zod | delivered |
| 4 | Tinyone (app landing) | planned | TypeScript | planned: Express server | not started |
| 5 | E-School (school) | planned | TypeScript | planned: Express server | not started |

Original uploads: `lucid-landing-page.zip`, `1__Quick.zip`, `2__Minimo.zip`, `3__Tinyone.zip`, `4__E-School.zip` (static HTML/Bootstrap templates). The earlier `coding-school.zip` and Cat-Hermione assignment are separate topics.

## 3. Architecture decision for the next two sites

Tinyone and E-School will use **one repository with two folders**: `client/` (Next.js, TypeScript, Tailwind) and `server/` (Express, TypeScript, Mongoose, JWT, Zod), plus root scripts and one CI workflow. Reasons: one link, one README and one history for a portfolio; atomic commits that change API and UI together; the Express server is a visible, separate skill; client deploys to Vercel and server to Render/Railway independently. Two repositories only make sense for separate teams or release cycles. Lucid, Quick and Minimo stay as single Next.js full-stack apps unless the owner asks to convert them.

## 5. Quick.: `quick-digital-studio`

**What it is:** an animated, responsive full-stack digital-studio website rebuilt from the owner's Bootstrap template "Quick." (original colours: blue `#008aff`, navy `#0f2656`, coral `#f15767`; Poppins; her own SVG illustrations in `public/images`). TypeScript strict.
**Stack:** Next.js 16.3.8, React 19, Tailwind CSS 4 (`@theme` tokens), MongoDB driver `mongodb` ^6 with a JSON-file fallback, react-icons, `tsx` for tests. No Zod (handwritten typed validators).

**Pages and sections:** `/` = Hero (typed rotating headline), tech marquee, Stats (count-up), Features (3D tilt cards with her illustrations), Process (4 steps, self-drawing line), Work (filterable projects with animated browser mockups), Testimonials (swipe carousel), About ("Meet the maker", orbiting LK monogram), FAQ (accordion + FAQPage JSON-LD), Call to action, Contact, Footer (animated waves, newsletter). `/privacy`, animated `404`, `error`, `global-error`.
**Loading and progress:** Preloader with live percentage and striped bar, `RouteProgress` (top bar on navigation), `ScrollProgress` (gradient bar with glowing head), `BackToTop` with circular progress ring, gradient scrollbar.
**Dark mode (v1.1.0, branch `feat/dark-mode`):** `lib/theme.ts` (key `quick-theme`, inline no-flash script in `<head>`), animated sun/moon `ThemeToggle`, semantic Tailwind tokens `bg-surface`, `bg-card`, `text-ink`, `shadow-shade`, dark palette in `.dark {}` in `globals.css`, `logo-dark.svg`, light plates behind illustrations, WCAG contrast checked (brand blue on light tint is 3.06:1 in day mode, a known limitation). Guide: `docs/THEMING.md`.

**Backend:** `src/lib/store` has a `Store` interface (`insert`, `list`, `count`, `findOne`, `insertUnique`, `update`, `remove`) with `fileStore.ts` and `mongoStore.ts`; `getStore()` picks MongoDB when `MONGODB_URI` is set. Routes: `GET /api/health`, `/api/projects`, `/api/testimonials`, `/api/faqs`; `POST /api/contact`, `/api/newsletter`; admin with `x-api-key`: `GET /api/admin/messages` (status filter), `PATCH` and `DELETE /api/admin/messages/[id]`, `GET /api/admin/subscribers`, `/api/admin/stats`. Honeypot, rate limit, same-origin, body limit, security headers.
**SEO:** `layout.tsx` metadata (author Lamia Kajal, keywords), `JsonLd` (Person, WebSite, ProfessionalService, WebPage, FAQPage), robots, sitemap, manifest, favicon set from her original Q icon, OG image. Default site URL `https://lamiakajal.com`.
**Tests:** 40 (`tsx --test`), including a Store contract run against both the file store and the MongoDB store (with an in-memory fake `Db`).
**Env:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `MONGODB_URI`, `MONGODB_DB`, `ADMIN_API_KEY`, `GOOGLE_SITE_VERIFICATION`, `RATE_LIMIT_MAX`, `DATA_DIR`. `npm run keygen` prints an admin key.
**Git:** 158 commits, 16 branches, tags v0.1.0, v0.5.0, v1.0.0, v1.1.0. **No `package-lock.json` in the zip** (the owner must run `npm install` and commit it; CI tolerates its absence).

**Change history (A to Z):** (1) analysed the template and its assets; (2) built the TypeScript app, backend, tests, docs; (3) found and fixed Tailwind 4 syntax issues (`placeholder:text-*`, trailing `!`), ARIA roles on the Work filter; (4) type-checked with stubs and server-rendered every page; (5) built the branch history (design system, UI primitives, loading, sections, pages, SEO, docs, CI); (6) added dark mode on its own branch and tag v1.1.0; (7) the font `<link>` approach was applied here too from the start.

**Known limits:** testimonials, projects and stats are labelled samples to replace with real data (`src/data`). Contact email defaults to `hello@lamiakajal.com` (may not exist). MongoDB store verified only with a fake. Real `next build` not run in the sandbox.

## 8. Prompt to give another Claude

> You are a Principal Full-Stack Architect and Senior Code Reviewer. Read `PROJECT_HANDOFF.md` (or `docs/AI_HANDOFF.md` in the repo) first. The project is one of Lamia Kajal's separate websites; keep its style, stack and conventions. Before changing code, state what you will change. After changing, run what you can (type check, tests, render) and say honestly what you could not verify. Commit with Conventional Commits on a feature branch and merge with `--no-ff`; never backdate commits. Reply to the owner in Bengali, write code, comments and docs in English, give copy-paste PowerShell commands, and never use lorem ipsum.
