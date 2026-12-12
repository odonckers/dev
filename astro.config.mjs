// @ts-check
import { defineConfig } from "astro/config";
import cards from "./src/og/integration.ts";

// The site lives at the root of odonckers.dev. SITE and BASE override that,
// for example BASE=/dev for a build served from https://odonckers.github.io/dev/.
export default defineConfig({
  site: process.env.SITE ?? "https://odonckers.dev",
  base: process.env.BASE ?? "/",
  trailingSlash: "always",
  build: { assets: "assets" },
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
    // Mermaid blocks stay as plain text here and render as diagrams in the browser (src/mermaid.ts).
    syntaxHighlight: { type: "shiki", excludeLangs: ["mermaid", "math"] },
  },
  // The short log became the journal on 2026-12-05.
  // /stack/ became a home section on 2026-12-12; /now/ was retired.
  redirects: { "/log/": "/journal/", "/writing/": "/articles/", "/writing/[slug]": "/articles/[slug]", "/now/": "/", "/stack/": "/#stack" },
  // A link-preview card for every page, drawn after the build.
  integrations: [cards()],
});
