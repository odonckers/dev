// Draws the icons in the site's main navigation. Each icon is a list of parts on a 32-unit canvas; this file is their source.
// Run `node scripts/icons.mjs` after a change, then look at them (ICONS.md says how).
import { writeFileSync } from "node:fs";

// Stroked lines and outlines. The site never fills an icon, so there is no fillable body.
const line = (d) => `<path d="${d}"/>`;
// The one solid block every icon carries: the cursor.
const block = (d) => `<path d="${d}" fill="currentColor" stroke="none"/>`;
// Rectangles by their centre lines (stroked) or their edges (solid).
const box = (x0, y0, x1, y1) => `M${x0} ${y0}H${x1}V${y1}H${x0}Z`;
const rect = box;

const icons = {
  // journal: a notebook, its label the block.
  notebook: [
    line(box(6.5, 4.5, 25.5, 27.5)),
    line("M12 6V26"),
    block(rect(16.5, 9, 22, 13)),
  ],
  // now: a clock, its centre the block.
  clock: [
    line("M27.5 16A11.5 11.5 0 1 1 4.5 16A11.5 11.5 0 1 1 27.5 16Z"),
    line("M16 8V13.5M18.5 16H22"),
    block(rect(13.5, 13.5, 18.5, 18.5)),
  ],
  // writing: a page with a line of text and a cursor under it.
  page: [
    line("M6.5 4.5H18.5L25.5 11.5V27.5H6.5Z"),
    line("M18.5 5V11.5H25"),
    line("M11 16.5H21"),
    block(rect(11, 20.5, 14.5, 24.5)),
  ],
  // projects: tiles, one already set.
  tiles: [
    line(`${box(4.5, 4.5, 12.5, 12.5)}${box(19.5, 4.5, 27.5, 12.5)}${box(4.5, 19.5, 12.5, 27.5)}`),
    block(rect(18, 18, 29, 29)),
  ],
  // résumé: a page with a photo and two lines.
  resume: [
    line(box(6.5, 4.5, 25.5, 27.5)),
    line("M10 17H22M10 22.5H18"),
    block(rect(9.5, 8.5, 14, 13)),
  ],
  // stack: layers, the top one solid.
  layers: [
    line("M4.5 16.5L16 22.25L27.5 16.5M4.5 22.25L16 28L27.5 22.25"),
    block("M16 3L29 9.5L16 16L3 9.5Z"),
  ],
};

// Drawn on a 32-unit grid and shown at 16px: one unit is one device pixel on a 2× screen.
const svg = (parts) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter">${parts.join("")}</svg>\n`;

const out = new URL("../src/icons/", import.meta.url);
for (const [name, parts] of Object.entries(icons)) writeFileSync(new URL(`${name}.svg`, out), svg(parts));
console.log(`${Object.keys(icons).length} icons written to src/icons/`);
