# husseinhany.dev

Personal portfolio of Hussein Hany, in English and Arabic: https://husseinhany.dev

Built with Nuxt 3, Vue 3, Tailwind CSS, Nuxt Content and GSAP, generated as a
static site and served from Cloudflare. The visual identity is described in
`DESIGN.md`.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # static build in .output/public
```

Portfolio content lives in `server/data/portfolio/en.json` and `ar.json`. Notes
are Markdown files in `content/notes/en/` and `content/notes/ar/`. Guidelines
for contributors and coding agents are in `AGENTS.md`.

## Deploy

Pushing to `main` deploys to Cloudflare through GitHub Actions. Hosting, domain
and redirect details are in `CUSTOM_DOMAIN.md`.
