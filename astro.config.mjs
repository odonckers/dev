// @ts-check
import { defineConfig } from "astro/config";

// SITE and BASE let one build serve GitHub Pages (https://odonckers.github.io/portfolio/)
// and, later, a custom domain at "/". Set them in the deploy workflow.
export default defineConfig({
  site: process.env.SITE ?? "https://odonckers.github.io",
  base: process.env.BASE ?? "/portfolio",
  trailingSlash: "always",
  build: { assets: "assets" },
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
});
