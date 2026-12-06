# Design skills

Seven design skills (six MIT, `draw-icons` Apache 2.0), copied in so every agent that works on this repo has them. Each folder keeps its upstream `LICENSE`.

| Skill | Upstream | Commit |
| --- | --- | --- |
| `hallmark` | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) `skills/hallmark` | `04977e1` |
| `taste-skill` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) `skills/taste-skill` | `952435f` |
| `gridlines` | [pritamux/gridlines](https://github.com/pritamux/gridlines) `skills/gridlines` | `ae39319` |
| `diagram-design` | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) `skills/diagram-design` | `d493a68` |
| `draw-icons` | [ronykax/skills](https://github.com/ronykax/skills) `skills/draw-icons` | `2f51ef3` |
| `extract-taste` | [ibelick/skills](https://github.com/ibelick/skills) `skills/extract-taste` | `aa3806d` |
| `ui-ux-pro-max` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) `.claude/skills/ui-ux-pro-max` | `6bebbb9` |

Checks to run before a design change ships:

```sh
node .claude/skills/hallmark/scripts/sloplint.mjs src/styles/site.css
npm run build && node .claude/skills/taste-skill/scripts/copy-lint.mjs dist/index.html --kind service
# with `npm run preview` running: draw the edge lines and list every item off them
node .claude/skills/gridlines/audit.mjs http://localhost:4321/ .gridlines 1440
node .claude/skills/gridlines/audit.mjs http://localhost:4321/ .gridlines 390
```

`draw-icons` draws the icons in the header nav. Its spec for this site is `ICONS.md` at the repo root, and the icons' source is `scripts/icons.mjs`. Render a sheet with `npm install --prefix .claude/skills/draw-icons/scripts` once, then `node .claude/skills/draw-icons/scripts/sheet.mjs /tmp/sheet.png 16 src/icons/*.svg`.

`extract-taste` turned Apple's developer design pages into the canvas at `taste/apple-developer/` (open its `index.html`). Before UI work, read its `:root` values, header rules and the pieces the work needs. `measure.mjs` needs a Chromium; in a cloud session run it with `CHROME_PATH=/opt/pw-browsers/chromium` and pass Chrome `--no-sandbox` and the proxy (www.apple.com is blocked there, developer.apple.com is not).

The site's recorded edge lines are in `docs/design-policy.md`. Gridlines reads them as the target.

`diagram-design` is skinned with the site's colours and faces. The skin lives in `docs/diagram-style-guide.md`, and the update script copies it back after every update.

To update, run `scripts/update-skills.sh`, read the diff, and commit it as `chore(skills): update design skills`.

## Daily journal

`daily-journal/` is this repo's own skill, not a copy. It is the procedure the end-of-day routine follows to write journal entries. Run it by hand by asking Claude Code to "write up today".
