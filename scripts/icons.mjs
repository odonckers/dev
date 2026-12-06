// Draws the site's icons. Each icon is a list of parts on a 32-unit canvas; this file is their source.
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
  // OwenOS: the chip everything else runs on.
  chip: [
    line(box(8.5, 8.5, 23.5, 23.5)),
    line("M12.5 4.5V7M19.5 4.5V7M12.5 25V27.5M19.5 25V27.5M4.5 12.5H7M4.5 19.5H7M25 12.5H27.5M25 19.5H27.5"),
    block(rect(13, 13, 19, 19)),
  ],
  // Infrastructure: two units in a rack.
  rack: [
    line(`${box(4.5, 4.5, 27.5, 14.5)}${box(4.5, 17.5, 27.5, 27.5)}`),
    line("M17 9.5H23M17 22.5H23"),
    block(rect(8, 8, 12, 11)),
  ],
  // odonckers.dev: a prompt waiting for input, as in the favicon.
  terminal: [
    line(box(4.5, 5.5, 27.5, 26.5)),
    line("M10 11.5L14.5 16L10 20.5"),
    block(rect(16.5, 18.5, 23, 22)),
  ],
  // Worldpane: a window, one pane lit.
  pane: [
    line(box(4.5, 4.5, 27.5, 27.5)),
    line("M16 6V26M6 16H26"),
    block(rect(6, 6, 14.5, 14.5)),
  ],
  // Remembrancer: a card-catalogue drawer, cards standing in it.
  drawer: [
    line(box(4.5, 11.5, 27.5, 27.5)),
    line("M8 7.5H24M11 3.5H21"),
    block(rect(12, 16, 20, 20)),
  ],
  // domestic-ui: a house, square-cornered, its door the block.
  house: [
    line("M6.5 14V27.5H25.5V14"),
    line("M4.5 15.5L16 4L27.5 15.5"),
    block(rect(13, 19, 19, 29)),
  ],
  // Redline: a ticket, struck through.
  ticket: [
    line("M4.5 7.5H27.5V12.5A3.5 3.5 0 0 0 27.5 19.5V24.5H4.5V19.5A3.5 3.5 0 0 0 4.5 12.5Z"),
    block(rect(10, 14, 22, 18)),
  ],
  // Berean: an open book with a ribbon.
  book: [
    line("M16 9L4.5 6V24.5L16 27.5L27.5 24.5V6Z"),
    line("M16 10V26"),
    block("M20 4H25V14L22.5 11.5L20 14Z"),
  ],
  // Tessera: tiles, one already set.
  tiles: [
    line(`${box(4.5, 4.5, 12.5, 12.5)}${box(19.5, 4.5, 27.5, 12.5)}${box(4.5, 19.5, 12.5, 27.5)}`),
    block(rect(18, 18, 29, 29)),
  ],
  // Account lockdown: a padlock.
  lock: [
    line(box(6.5, 15.5, 25.5, 27.5)),
    line("M10.5 15V10.5A5.5 5.5 0 0 1 21.5 10.5V15"),
    block(rect(14.5, 19, 17.5, 24)),
  ],
  // The assistant sidebar: a window with a panel down its right side.
  sidebar: [
    line(box(4.5, 5.5, 27.5, 26.5)),
    line("M8 11.5H14M8 16H14M8 20.5H12"),
    block(rect(19, 9, 23, 23)),
  ],
  // Delete the stopgap: a bin.
  bin: [
    line("M7.5 10V27.5H24.5V10"),
    line("M4.5 9.5H27.5M13.5 14V23M18.5 14V23"),
    block(rect(12, 3, 20, 8)),
  ],
  // Software factories: a sawtooth roof and a chimney.
  factory: [
    line("M4.5 27.5V15.5L10.5 9.5V15.5L16.5 9.5V15.5L22.5 9.5V3.5H27.5V27.5Z"),
    block(rect(13, 20, 19, 26)),
  ],
  // Teaching ownership: a key.
  key: [
    line("M17 16A6.25 6.25 0 1 1 4.5 16A6.25 6.25 0 1 1 17 16Z"),
    line("M18.5 16H27.5"),
    block(rect(21, 17.5, 29, 23)),
  ],
};

const svg = (parts) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter">${parts.join("")}</svg>\n`;

const out = new URL("../src/icons/", import.meta.url);
for (const [name, parts] of Object.entries(icons)) writeFileSync(new URL(`${name}.svg`, out), svg(parts));
console.log(`${Object.keys(icons).length} icons written to src/icons/`);
