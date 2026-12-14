#!/usr/bin/env node
// Render every cover in social/*/ to a PNG at twice its size. Each page sets its own size on <html>
// (X 1500×500, LinkedIn 1584×396).
//
//   node social/render.mjs
//
// Needs the repo's node_modules (for the fonts) and a Playwright with Chromium. The site doesn't
// depend on Playwright, so this loads it with require, which also finds a global install.
import { createRequire } from "node:module";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = new URL(".", import.meta.url).pathname;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2000, height: 1000 }, deviceScaleFactor: 2 });
for (const dir of readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  for (const file of readdirSync(join(root, dir.name)).filter((f) => f.endsWith(".html"))) {
    const path = join(root, dir.name, file);
    await page.goto(`file://${path}`);
    await page.evaluate(() => document.fonts.ready);
    const size = await page.evaluate(() => {
      const r = document.documentElement.getBoundingClientRect();
      return { width: Math.round(r.width), height: Math.round(r.height) };
    });
    await page.setViewportSize(size);
    await page.screenshot({ path: path.replace(/\.html$/, ".png") });
  }
}
await browser.close();
