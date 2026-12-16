import { defineConfig } from "cf/config";

// Static-files-only Worker: `pnpm generate` builds the site into .output/public,
// then `cf deploy .output/public` uploads it. There is no Worker entrypoint.
export default defineConfig({
  worker: {
    name: "husseinhany-portfolio",
    compatibilityDate: "2026-12-16",
    domains: ["husseinhany.dev", "www.husseinhany.dev"],
    workersDev: false,
    // Pull requests get preview links on husseinhany.workers.dev (see deploy.yml).
    previewUrls: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
