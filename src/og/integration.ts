// After the build, draws a link-preview card for every page that asks for one. A page asks through the tags
// Base.astro writes: og:image says where the card goes, twitter:title and twitter:description say what it reads,
// and <main data-file> gives the file path on top. The page stays the one source of its own words.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { renderCard } from "./render";

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const unescape = (s: string) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e: string) =>
    e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : (ENTITIES[e] ?? m),
  );
const attr = (html: string, pattern: RegExp) => {
  const m = html.match(pattern);
  return m ? unescape(m[1]) : undefined;
};
const meta = (html: string, key: string) => attr(html, new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`));

export default function cards(): AstroIntegration {
  let base = "/";
  return {
    name: "link-preview-cards",
    hooks: {
      "astro:config:done": ({ config }) => {
        base = config.base.endsWith("/") ? config.base : `${config.base}/`;
      },
      "astro:build:done": async ({ dir, pages, logger }) => {
        const out = fileURLToPath(dir);
        let drawn = 0;
        for (const { pathname } of pages) {
          const html = await readFile(`${out}${pathname}index.html`, "utf8")
            .catch(() => readFile(`${out}${pathname.replace(/\/$/, "")}.html`, "utf8")) // 404.html
            .catch(() => undefined);
          const image = html && meta(html, "og:image");
          const title = html && meta(html, "twitter:title");
          if (!html || !image || !title) continue;
          const file = attr(html, /<main [^>]*data-file="([^"]*)"/) ?? "";
          const png = await renderCard({ eyebrow: `~/${file}`, title, description: meta(html, "twitter:description") });
          const target = `${out}${new URL(image).pathname.slice(base.length)}`;
          await mkdir(dirname(target), { recursive: true });
          await writeFile(target, png);
          drawn++;
        }
        logger.info(`drew ${drawn} link-preview cards`);
      },
    },
  };
}
