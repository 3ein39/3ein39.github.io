# husseinhany.dev

Personal portfolio of Hussein Hany, in English and Arabic: https://husseinhany.dev

Built with Nuxt 3, Vue 3 and Tailwind CSS, generated as a static site and
served from Cloudflare.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # static build in .output/public
```

Content lives in `server/data/portfolio/en.json` and `ar.json`. Guidelines for
contributors and coding agents are in `AGENTS.md`.

## Deploy

Pushing to `main` deploys to Cloudflare through GitHub Actions. Hosting, domain
and redirect details are in `CUSTOM_DOMAIN.md`.
