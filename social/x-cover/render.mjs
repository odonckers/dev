#!/usr/bin/env node
// Render each cover here to a 3000×1000 PNG (X shows it at 1500×500).
//
//   node social/x-cover/render.mjs
//
// Needs the repo's node_modules (for the fonts) and a Playwright with Chromium. The site doesn't
// depend on Playwright, so this loads it with require, which also finds a global install.
import { createRequire } from "node:module";
import { readdirSync } from "node:fs";

const { chromium } = createRequire(import.meta.url)("playwright");

const dir = new URL(".", import.meta.url).pathname;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1500, height: 500 }, deviceScaleFactor: 2 });
for (const file of readdirSync(dir).filter((f) => f.endsWith(".html"))) {
  await page.goto(`file://${dir}${file}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${dir}${file.replace(".html", ".png")}` });
}
await browser.close();
