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
  redirects: {
    "/log/": "/journal/",
    "/writing/": "/articles/",
    "/writing/[slug]": "/articles/[slug]",
    "/now/": "/",
    "/stack/": "/#stack",
    // The bench moved from /projects/ to /products/ on 2026-12-20. Old product URLs keep working.
    "/projects/": "/products/",
    "/projects/berean/": "/products/berean/",
    "/projects/calmshell/": "/products/calmshell/",
    "/projects/conventions/": "/products/conventions/",
    "/projects/documents/": "/products/documents/",
    "/projects/domestic-ui/": "/products/domestic-ui/",
    "/projects/infra/": "/products/infra/",
    "/projects/jw-language/": "/products/jw-language/",
    "/projects/login/": "/products/login/",
    "/projects/mordant/": "/products/mordant/",
    "/projects/odonckers-dev/": "/products/odonckers-dev/",
    "/projects/owenos/": "/products/owenos/",
    "/projects/redline/": "/products/redline/",
    "/projects/skills/": "/products/skills/",
    "/projects/stock-count/": "/products/stock-count/",
    "/projects/tessera/": "/products/tessera/",
    "/projects/wms/": "/products/wms/",
    "/projects/worldpane/": "/products/worldpane/",
    "/projects/wps/": "/products/wps/",
  },
  // A link-preview card for every page, drawn after the build.
  integrations: [cards()],
});
