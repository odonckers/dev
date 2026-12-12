# Icons

The rules for the site's own icons. Read this before drawing one, with the `draw-icons` skill (`.claude/skills/draw-icons/SKILL.md`). The source of every icon is `scripts/icons.mjs`; `node scripts/icons.mjs` writes `src/icons/*.svg`.

## Origin

Owen asked for sharp icons that match the monospace type and the Vim feel, on the header links to each area of the site. The rules come from the favicon (a `>` prompt and a block cursor, square-capped strokes) and from the UI: Commit Mono, 3px corner radius, flat paper and ink with no second tone.

## Rules

- **Canvas:** `viewBox="0 0 32 32"`, shown at 16px. Live area 3 to 29 on both axes; outer edges of strokes and blocks stay inside it. Coordinates snap to 0.5 units, one device pixel on a 2× screen.
- **Construction:** stroked paths, plus one solid block per icon: the cursor. It sits on the part that names the object (the notebook's label, the clock's centre, the set tile).
- **Weight:** stroke 3 units, 1.5px on screen, close to the stems of the 15px nav labels.
- **Ends and corners:** square caps, miter joins, every corner square. Circles stay round. Diagonals at 45° or the layers' 2:1 slope.
- **Tones:** one, `currentColor`, so an icon follows its link's colour in every sky.
- **Negative space:** gaps and holes at least 2.5 units (just over 1px).
- **Detail:** one object, two or three parts. No letters.

## Where they show

The pages in the sidebar, after the label at the trailing edge: journal `notebook`, articles `page`, projects `tiles`. The home page's sections above them carry no icon. `clock` and `layers` are drawn but unused since now and stack became home sections. Beside Owen's name, after a short rule, X, GitHub and LinkedIn show their own marks with no label, as ways to reach Owen rather than places on the site.

## Brand marks

Stack items and the X and GitHub links show the brand's official mark from Simple Icons (CC0), copied into `src/logos/` by `scripts/logos.mjs`, in `currentColor`. They sit before the name at 0.95em (15px in the nav, since a mark fills its box more than these icons do). They are never redrawn in this style. When a product has no mark of its own, the maker's is used: GPUI shows Zed's, UniFFI shows Mozilla's.

## Decisions

- The viewBox is twice the display size, against the skill's default, so the set keeps the favicon's 32 grid and stroke of 3. At 1× the half-unit edges soften; at 2× they are exact.
- Icons on project cards, the articles list, journal cards and page heads were tried in PR 14 and dropped: Owen didn't like the look.
- No fillable body: the nav never fills an icon.

## Neighbors

Render a new icon beside `notebook`, `clock` and `tiles`.
