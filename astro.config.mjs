// @ts-check
import { defineConfig } from "astro/config";

// The site lives at the root of odonckers.dev. SITE and BASE override that,
// for example BASE=/dev for a build served from https://odonckers.github.io/dev/.
export default defineConfig({
  site: process.env.SITE ?? "https://odonckers.dev",
  base: process.env.BASE ?? "/",
  trailingSlash: "always",
  build: { assets: "assets" },
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
});
