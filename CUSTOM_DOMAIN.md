# Hosting: husseinhany.dev on Cloudflare

The portfolio is a static Nuxt site (`nitro.preset: 'static'`). It is served by a
static-files-only Cloudflare Worker, `husseinhany-portfolio`, with no server code.

## How it deploys

- `.github/workflows/deploy.yml` runs `pnpm generate` on every pull request,
  deploys it with `cf previews deploy` and comments the preview link on the PR
  (one comment, updated on each push). Previews live on
  `<branch>-husseinhany-portfolio.husseinhany.workers.dev`; the plain
  `husseinhany-portfolio.husseinhany.workers.dev` address is off
  (`workersDev: false`, `previewUrls: true` in `cloudflare.config.ts`).
  PRs from forks only build, because they don't get the secrets.
- On pushes to `main` it also runs `cf deploy .output/public`, which uploads the
  files and applies the settings in `cloudflare.config.ts` (Worker name, both
  custom domains, 404 page, trailing-slash handling).
- The workflow uses two repository secrets: `CLOUDFLARE_API_TOKEN` (an
  account-owned token named "GitHub Actions - husseinhany.dev portfolio deploy",
  limited to Workers Scripts Write on the account and Workers Routes Write, DNS
  Write and Zone Read on husseinhany.dev) and `CLOUDFLARE_ACCOUNT_ID`.
- To deploy by hand: `cf auth login` once, then `pnpm run deploy`.

`cf init` can't configure this project automatically because it needs Nuxt 4.7+,
so `cloudflare.config.ts` is written by hand. Revisit after upgrading Nuxt.

## Domain settings (Cloudflare zone husseinhany.dev)

- Both `husseinhany.dev` and `www.husseinhany.dev` are Worker custom domains;
  Cloudflare manages their DNS records and HTTPS certificates.
- **Always Use HTTPS** is on, so `http://` redirects to `https://`.
- A redirect rule (phase `http_request_dynamic_redirect`) sends
  `www.husseinhany.dev/*` to `https://husseinhany.dev/*` with a 301, keeping the
  path and query string.

## Old address: 3ein39.github.io

GitHub Pages still serves the `gh-pages` branch, but the workflow now publishes
only a redirect page there (`index.html` and `404.html`), which forwards any old
link to the same path on husseinhany.dev. Keep Pages switched on so old links on
LinkedIn, the CV and elsewhere keep working.

## Site URL in code

`runtimeConfig.public.siteUrl` in `nuxt.config.js`, `public/robots.txt` and
`public/sitemap.xml` all use `https://husseinhany.dev`. `pages/[[locale]].vue`
builds the canonical, hreflang, og:url and og:image tags from `siteUrl`.

## Web Analytics

Cloudflare Web Analytics (cookie-free) is on for husseinhany.dev. Its automatic
injection doesn't reach pages served by the Worker, so it is turned off and the
beacon script is added in `nuxt.config.js` (`app.head.script`) with the site's
public token. View the numbers in the Cloudflare dashboard under Analytics & Logs
→ Web Analytics.
