# TRIDE Corporation website (stage 1: design system + homepage)

Astro static site, deployable free on Cloudflare Pages.

## Run locally
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # outputs dist/

## Expand
Add a page in `src/pages/`, then set `live: true` for it in `src/data/site.ts`. Navigation, footer and cards update automatically. New subsidiaries: add an entry to `arms`.

## Deploy (GitHub + Cloudflare Pages)
1. Create a GitHub repo, then `git init && git add . && git commit -m "Initial site" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
3. Framework preset: Astro. Build command `npm run build`. Output directory `dist`.
4. Set `site` in `astro.config.mjs` to your real domain.
5. Pages project > Custom domains > add your domain. Cloudflare sets the DNS records and HTTPS automatically if the domain is on Cloudflare.
6. Every future `git push` to `main` redeploys automatically.

## Photography
Add a dark architectural photo as `public/images/hero.jpg` (1920px wide, under 300 KB). The homepage hero uses it automatically under a dark overlay; without it the hero stays plain dark.

## Contact form
Set `PUBLIC_CONTACT_EMAIL` (copy `.env.example` to `.env` locally; in Cloudflare Pages add it under Settings > Environment variables). The form validates, then opens the visitor's email app addressed to you. For direct sending later, a Cloudflare Pages Function with an email API can replace this.
