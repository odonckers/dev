# Icons

The rules for the site's own icons. Read this before drawing one, with the `draw-icons` skill (`.claude/skills/draw-icons/SKILL.md`). The source of every icon is `scripts/icons.mjs`; `node scripts/icons.mjs` writes `src/icons/*.svg`.

## Origin

Owen asked for sharp icons that match the monospace type and the Vim feel. The rules come from the favicon (a `>` prompt and a block cursor, 3px square-capped strokes on 32px) and from the UI: Commit Mono Bold headings, 3px corner radius, flat paper and ink with no second tone.

## Rules

- **Canvas:** `viewBox="0 0 32 32"`. Live area 3–29 on both axes; outer edges of strokes and blocks stay inside it. Coordinates snap to 0.5 units, one device pixel at 2× screens.
- **Construction:** stroked paths, plus exactly one solid block per icon: the cursor. It sits on the part that names the object (the door of the house, the keyhole, the set tile). Blocks are at least 3 units on their short side.
- **Weight:** stroke 3, everywhere, at every size.
- **Ends and corners:** square caps, miter joins, every corner square. Circles and arcs stay round (the key's bow, the lock's shackle, the ticket's notches). Diagonals run at 45°.
- **Tones:** one, `currentColor`. The site sets it to `--color-ink`.
- **Negative space:** gaps and holes at least 2 units.
- **Detail:** one object, two to four parts. No letters.
- **Signature:** the solid block.

## Sizes

- 32px: project cards, the writing list, journal cards.
- 64px: the top of a project or story page. This is the 32px drawing at 2×, not its own drawing, so every unit stays on the pixel grid and the strokes match the 6px stems of the display headings.

## Decisions

- No fillable body. The site never fills an icon for a selected state, so lines are open paths and the one solid part is drawn as such.
- Brand marks (GitHub, Terraform and the rest of `/stack/`) are never redrawn here. Tech pages stay text.
- Values keep their line numbers and no icons: the numbered list is the Vim motif there.
- A journal write-up shows its project's icon unless it sets `icon` for a day that deserves its own.
- OwenOS was first a hub (a block with four spokes). At 32px it read as a medical cross, so it became a chip.

## Neighbors

Render a new icon beside `terminal`, `house` and `key`.
