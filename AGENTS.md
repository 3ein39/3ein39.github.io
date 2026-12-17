# Project Guidelines

## Overview

This repository is a Nuxt 3 personal portfolio deployed as a static site to
Cloudflare (a static-files-only Worker) at https://husseinhany.dev. The application is server-rendered during generation, with
English and Arabic portfolio content loaded from JSON through a Nitro API
endpoint. Keep generated `.nuxt/` and `.output/` files out of source changes.

## Architecture

- Read `DESIGN.md` before any visual change: it defines the palette, type,
  shapes, motion rules and the list of patterns to avoid.
- `pages/[[locale]]/index.vue` is the main page and owns portfolio loading,
  locale switching, SEO metadata, and section observation. Theme switching
  lives in `composables/useTheme.ts`, shared with the notes pages. It is
  prerendered once per locale: English at `/` and Arabic at `/ar/`
  (`localePath()` in `constants/locales.ts`). Switching locale navigates
  between those URLs; `/` redirects to `/ar/` on the client when the saved
  choice or browser language is Arabic.
- `components/portfolio/` contains presentational Vue components. Pass content
  and theme classes through props rather than duplicating page-level state.
- `composables/`, `controllers/`, and `services/` contain the client-side
  composition/state boundary:
  `usePortfolio()` exposes the `PortfolioController`, which uses
  `PortfolioService` to fetch locale data.
- `server/api/portfolio/[locale].get.ts` validates locales and serves
  `server/data/portfolio/en.json` or `ar.json`.
- `constants/locales.ts` is the shared source for supported locales, the
  `Locale` type and locale metadata.
- `types/portfolio.ts` describes the locale JSON (`PortfolioContent` and its
  parts). `services/portfolioService.ts` checks both JSON files against it with
  `satisfies`, so a missing or misspelled field fails the typecheck.
- `constants/theme.ts` exports `themeStyles`, the light/dark Tailwind class
  tokens shared by the page and `error.vue`. `tailwind.config.ts` adds
  `constants/` to Tailwind's content paths so these classes are generated.
- `error.vue` is the 404/error page. It picks English or Arabic from the URL
  (`/ar/...` → Arabic) and reads its strings from `notFound` in the locale
  JSON files.
- `components/portfolio/CommandPalette.vue` is the ⌘K / Ctrl K menu (and the
  mobile menu), on the home page and every notes page (`useCommandPalette()`,
  opened from `PaletteTrigger.vue`). It lists every published note, so notes
  are searchable from anywhere. Its strings live under `palette` in the locale
  JSON files.
- Notes (the blog) use Nuxt Content (`content.config.ts`, collection `notes`).
  A note is `content/notes/en/<slug>.md` and, optionally, its translation at
  `content/notes/ar/<slug>.md`; they are served at `/notes/<slug>/` and
  `/ar/notes/<slug>/` by `pages/[[locale]]/notes/`. Markdown can use the
  components in `components/content/`: `::callout{type="tip|note|warning"}` and
  interactive explainers such as `::angle-explorer`. Set `draft: true` in the
  front matter to keep a note off the site. The home page shows the two
  latest notes (`LatestNotes.vue`).
- `server/routes/sitemap.xml.ts` builds `sitemap.xml` at generate time from the
  notes collection, so new notes need no sitemap edit.
- `nuxt.config.ts` configures Tailwind, `motion-v`, Nuxt Content (Node's
  built-in SQLite), self-hosted fonts (`@nuxt/fonts`: Space Grotesk, IBM Plex
  Sans Arabic), view transitions, SSR/static Nitro output, and prerendered
  routes (`crawlLinks` picks up every note).
- Colours are CSS variables in `assets/css/main.css` (`--c-*`, light in `:root`,
  dark in `:root.dark`), exposed as Tailwind colours (`bg-page`, `text-signal`,
  …) in `tailwind.config.ts`. `main.css` also holds the theme view transition.
- `components/portfolio/SeedField.vue` is the hero's golden-angle seed field.
  GSAP is imported on demand only for its reset animation and the notes
  explainers; keep it out of the initial bundle.
- `.github/workflows/deploy.yml` builds every pull request and deploys a
  Cloudflare preview, commenting its link on the PR. On pushes to
  `main` it runs `cf deploy .output/public` (settings in `cloudflare.config.ts`)
  and publishes a redirect page to the `gh-pages` branch so old
  3ein39.github.io links forward to husseinhany.dev. See `CUSTOM_DOMAIN.md`.
- `public/_headers` sets Cloudflare response headers: year-long caching for
  hashed `/_nuxt/` files and basic security headers.
- `public/` also holds the icons (face crops of the profile photo) and
  `site.webmanifest`; `nuxt.config.ts` links them in `app.head.link`.

## Build and Run

Use Node.js 24 (the CI workflow uses Node 24) and pnpm 12. pnpm 12 refuses
to install when a dependency's build script isn't approved; the approvals
live under `allowBuilds` in `pnpm-workspace.yaml`.

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm typecheck
pnpm generate
pnpm preview
```

`pnpm dev` starts the local server at `http://localhost:3000`.
`pnpm generate` is the deployment-oriented static build, and `pnpm preview`
builds and serves a production preview. The repository currently has no test
runner or lint/format script; at minimum, run `pnpm typecheck` and
`pnpm generate` after application changes (CI runs both). The equivalent npm commands work when dependencies
are already installed, but pnpm is the canonical package manager because
`pnpm-lock.yaml` is committed and CI uses pnpm.

## Code Conventions

- Follow the existing Vue 3 `<script setup>` and Composition API patterns.
- Use Nuxt aliases such as `~/components/...` and Nuxt auto-imports where the
  surrounding file already does so.
- Keep reusable UI in components and keep content in the locale JSON files;
  do not hard-code translated portfolio copy in templates.
- Preserve both `en` and `ar` content, including `dir`, RTL behavior, and
  locale-aware document metadata, when changing portfolio data or UI.
- Use Tailwind utility classes and the existing `themeStyles` pattern for
  light/dark styling. Avoid introducing a second styling or state-management
  system without a clear need.
- The visual language is in `DESIGN.md`: a green-black base, cyan for
  everything clickable and nothing else, pollen for data (numbers, dates),
  coral for editorial accents, Space Grotesk type. Use the palette's Tailwind
  colours or `themeStyles` tokens, never new hex values in components.
- Motion: one orchestrated moment per page instead of reveals on every section.
  Use CSS where possible, `motion-v` for scroll-linked values and presence, and
  GSAP (imported on demand) only for interactive explainers. Every animation
  must respect `prefers-reduced-motion`. Icons come from `@phosphor-icons/vue`.
- The source is TypeScript (Nuxt's strict config). Components use
  `<script setup lang="ts">` with type-based `defineProps<...>()` and
  `defineEmits<...>()`; type `themeStyles` props as `ThemeStyles` from
  `constants/theme.ts`, and content props with the types in
  `types/portfolio.ts`. Avoid `any`. TypeScript stays on 6.x because
  `vue-tsc` doesn't support TypeScript 7 yet.
- Use four-space indentation in Vue and TypeScript files, single quotes, and
  no semicolons (config files keep their existing style).
- Do not edit generated files under `.nuxt/` or `.output/`; update source,
  configuration, or content instead.

## Safe Validation

For locale or data changes, verify both `/api/portfolio/en` and
`/api/portfolio/ar` in a generated or development build. For UI changes,
check both themes and both locales, especially Arabic RTL layout and mobile
breakpoints. Keep deployment behavior compatible with the static Nitro preset
(`app.baseURL` stays `/`).

## Current Follow-up Areas

See `TODO.md`.
