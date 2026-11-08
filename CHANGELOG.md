# Changelog

All notable changes are documented here. The format follows [Keep a Changelog](https://keepachangelog.com),
and the project uses [Semantic Versioning](https://semver.org).

## [1.1.0]

### Added
- Light and dark mode with an animated sun/moon toggle in the navbar.
- Dark palette with semantic `surface` and `card` colours, a light-text logo and light plates behind the illustrations.
- No-flash theme loading, saved choice in `localStorage` and live following of the system setting.
- Theme-aware browser colour (`theme-color`) and native form controls/scrollbars (`color-scheme`).
- Theming guide and tests for the theme init script.

## [1.0.0]

### Added
- Complete rebuild of the original static Quick. template as a full-stack TypeScript application.
- Sections: hero, technology marquee, statistics, features, process, work, testimonials, about, FAQ,
  call to action, contact and footer, plus a privacy policy page.
- Loading screen with percentage, route loading bar, animated scroll progress bar, gradient scrollbar and
  back-to-top button with a progress ring.
- Loop animations, scroll reveal, count-up numbers, tilt cards and reduced-motion support.
- REST API with contact, newsletter, public content and protected admin endpoints.
- MongoDB storage with a JSON-file fallback, validation, honeypot, rate limiting and security headers.
- Animated 404 page, error pages, favicon set, Open Graph image, sitemap, robots, manifest and JSON-LD.
- 36 automated tests, strict TypeScript, ESLint and a GitHub Actions workflow.
- Documentation: architecture, API, deployment, MongoDB, SEO, animations and GitHub setup guides.
