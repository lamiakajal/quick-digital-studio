# Deployment

## Vercel (recommended)

1. Push the repository to GitHub.
2. In [Vercel](https://vercel.com) choose **Add New → Project** and import the repository (framework preset: Next.js).
3. Add the environment variables from `.env.example`:
   - `NEXT_PUBLIC_SITE_URL` (your real domain, for example `https://lamiakajal.com`)
   - `NEXT_PUBLIC_CONTACT_EMAIL`
   - `MONGODB_URI` and `MONGODB_DB` (see [MONGODB.md](MONGODB.md))
   - `ADMIN_API_KEY` (generate a new one with `npm run keygen`; never reuse your local key)
   - optionally `GOOGLE_SITE_VERIFICATION`
4. Click **Deploy**. Every push to `main` redeploys automatically.
5. **Settings → Domains:** add your domain and follow the DNS instructions.

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them.

## Own server or Docker

```bash
npm ci
npm run build
npm start
```

Set the same environment variables. Without MongoDB the JSON store writes to `./.data`, so mount that folder as a
volume to keep the data.

## Rate limiting on serverless

The limiter in `src/lib/rateLimit.ts` keeps counters in memory, so each serverless instance has its own counters.
For strict global limits, replace it with a shared store such as Upstash Redis.

## Release checklist

- [ ] `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` all pass
- [ ] Sample projects and testimonials replaced with real ones
- [ ] Contact email and phone details are real
- [ ] Environment variables set in Vercel
- [ ] Domain connected and `NEXT_PUBLIC_SITE_URL` updated
- [ ] Sitemap submitted in Google Search Console
