# SEO Guide

The code already contains everything search engines read directly from the website. Ranking, however, also depends
on things outside the code, so follow the checklist below.

## What is built in

| Feature | Where |
| ------- | ----- |
| Title, description and keywords (including "Lamia Kajal") | `src/app/layout.tsx`, `src/lib/site.ts` |
| Canonical URL, robots rules, Open Graph, Twitter card | `src/app/layout.tsx` |
| Structured data: Person, WebSite, ProfessionalService, WebPage, FAQPage | `src/components/seo/JsonLd.tsx` |
| `robots.txt`, `sitemap.xml` and web manifest | `src/app/robots.ts`, `sitemap.ts`, `manifest.ts` |
| Author name in the About section and footer (`rel="author"`) | `About.tsx`, `Footer.tsx` |
| One `h1` per page, semantic HTML, alt texts, fast pages | all components |

## Checklist after deploying

1. Set `NEXT_PUBLIC_SITE_URL` to your real domain in Vercel and redeploy.
2. Open [Google Search Console](https://search.google.com/search-console), add your site as a property and verify it
   (paste the token into `GOOGLE_SITE_VERIFICATION`).
3. Submit `https://YOUR-DOMAIN/sitemap.xml` and use **URL Inspection → Request indexing** for the home page.
4. Link to the site from places Google already trusts: your GitHub profile README and repository website field,
   LinkedIn, Dev.to or Hashnode posts and your other portfolio pages. Use the name "Lamia Kajal" in the link text.
5. Spell the name the same way everywhere ("Lamia Kajal") so search engines connect all your profiles.
6. Replace the sample projects and testimonials with real content: pages with real, specific content rank better.
7. Check the result with the [Rich Results Test](https://search.google.com/test/rich-results) and
   [PageSpeed Insights](https://pagespeed.web.dev).

## Be realistic

Nobody can guarantee a position in search results. New sites usually need days to weeks to be indexed, and a common
name competes with other people. Backlinks from your own profiles and a few pieces of content that mention your name
help the most.
