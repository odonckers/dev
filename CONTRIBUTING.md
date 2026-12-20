# Writing for the site

Most changes here are one Markdown file. This page is the whole spec, so Owen, or an agent with no other context, can add to the site.

## The rules

- **Public facts only.** The repo and the site are public. Leave out secrets, personal life, clients, employers and other people, and any number you can't point to.
- **Closed source, open thinking.** A product with `source: closed` gets write-ups like any other, but no code, file paths, internal names, repo links, customers, prices or revenue.
- **Plain words.** Short sentences, active voice, no hype. Say what changed and why it matters.
- **Owen merges.** Anything an agent writes arrives as a pull request. Nothing goes live without his yes.
- **The build is the check.** A wrong field fails `npm run build` with a message naming the file and field.

## Journal write-ups

One write-up per product for each day it changed. Each is a folder, so its pictures sit beside it:

```
src/content/journal/2026-12-04-remembrancer/
  index.md
  docs-site.png
  try-the-rule.png
```

Start one with:

```sh
npm run new -- journal remembrancer "From a name to version 0.1"
```

### Fields

```markdown
---
product: remembrancer        # required. A file name in src/content/products/, without .md
date: 2026-12-04             # required. The day of the work, YYYY-MM-DD, New York time
title: "From a name to version 0.1"   # required. 90 characters or fewer
summary: "One or two sentences that make someone want to read on."   # required. 20 to 280 characters
kind: build                  # required. spike | build | fix | ship | research | design
status: building             # required. building | shipped | paused | done
by: hand                     # optional. hand (default) or routine, if the daily routine drafted it
stack: [terraform, github-actions]    # optional. Slugs from src/content/tech/ the day's work used
cover: ./docs-site.png       # optional. A picture in this folder, shown on cards and at the top
coverAlt: "What the picture shows"    # required with cover
links:                       # optional. PRs, docs, releases. Never for closed-source repos
  - label: "PR 1"
    href: "https://github.com/odonckers/remembrancer/pull/1"
draft: true                  # optional. Shows in npm run dev only
---
```

`kind` is the kind of day:

| Kind | Use it for |
| --- | --- |
| `spike` | A quick experiment to answer one question. |
| `build` | New capability. |
| `fix` | Bugs, review findings, hardening. |
| `ship` | Something went out to users. |
| `research` | Reading, comparing, deciding. |
| `design` | The shape of the thing: interfaces, models, flows. |

`status` is where the product stands after the day. `done` takes it off the home page.

### The body

Write it for a curious engineer who has never seen the product. A good write-up answers three things:

1. **Why.** Open with the problem or the question. Not "Today I worked on".
2. **What.** What changed, in plain words. Technical detail is welcome when you explain it.
3. **What it took.** The trade-off, the bug, the dead end, the review that caught something.

Use `##` headings when it runs past a few paragraphs. End with what's next, in a line or two.

### Diagrams

Two ways, depending on the diagram.

**Drawn diagrams, for the main picture.** Use the `diagram-design` skill in `.claude/skills/` (ask Claude Code to "draw a diagram of …"). It is already skinned with the site's colours and faces, so skip its first-run questions. It picks the right type (flowchart, architecture, sequence, state machine, timeline, quadrant and about fifty more) and writes one HTML file. Keep that file in the write-up's folder as the source, export the SVG next to it, and link the SVG like any picture:

```sh
cd .claude/skills/diagram-design
python3 scripts/self_check.py --offline <folder>/recall-check.html
python3 scripts/verify_geometry.py <folder>/recall-check.html
python3 scripts/export_svg.py <folder>/recall-check.html <folder>/recall-check.svg --system-fonts
```

```markdown
![What the diagram shows, in one sentence](./recall-check.svg)
```

On the page the SVG is inlined, so it takes the site's fonts and follows light and dark. See `src/content/journal/2026-12-04-remembrancer/` for a full example.

**Mermaid, for a quick sketch.** Any fenced block marked `mermaid` becomes a diagram in the browser:

````markdown
```mermaid
flowchart LR
  A[Agent asks] --> B{Allowed?}
  B -- yes --> C[Memory]
  B -- no --> D[Not found]
```
````

Use it for a small flow in the middle of a write-up. With scripting off, the reader sees the source text.

### Pictures

Put the file in the write-up's folder and link it relatively. The build resizes it and serves WebP.

```markdown
![The dashboard after the change, with three agents listed](./dashboard.png)
*An optional caption, in italics on the line straight after the picture.*
```

- Alt text says what the picture shows, for someone who can't see it.
- Screenshots: 1280×800 at 2× pixel density, PNG, cropped to what changed, sample data only.
- Set your best picture as `cover`, so the home page card shows it.

## Products

Path: `src/content/products/<name>.md`. The file name is the id write-ups use. Each product has a page at `/products/<name>/`. The bench is `/products/`.

| Field | Notes |
| --- | --- |
| `name`, `tagline` | Required. |
| `status` | `Shipping`, `Pre-release`, `In progress`, `Concept` or `Running`. |
| `layer` | A file name in `src/content/layers/`: `foundation`, `site`, `projects` (the default) or `spikes`. |
| `stack` | Slugs from `src/content/tech/`, such as `[rust, tauri]`. Each links to its page under `/stack/`. A slug with no file fails the build, so add the file first. |
| `links` | `label` and `href`. Leave empty for closed source. |
| `source` | `open` (default) or `closed`. |
| `repos` | GitHub repos as `owner/name`. The daily routine only writes up work in these. |
| `cover`, `coverAlt` | A picture beside the file, shown on the product page and its card. |
| `featured`, `order`, `draft` | Order on the bench. A draft product hides its write-ups too. |

The body is a few paragraphs: what it is, the problem, how it works.

To add a new product, add its file with `draft: true` in the same pull request as its first write-up. Owen removes the line when it can be public.

## Projects

Path: `src/content/projects/<name>.md`. A project is a work initiative. Each has a page at `/projects/<name>/`. There is no `/projects/` index: that path redirects to `/products/`. A project slug must not match a product slug.

| Field | Notes |
| --- | --- |
| `title`, `summary` | Required. |
| `work` | File names in `src/content/work/`. The role lists the project on the work timeline. |
| `products` | File names in `src/content/products/` the project was built on. |
| `start`, `end` | Optional dates. |
| `stack` | Slugs from `src/content/tech/`. |
| `order`, `draft` | Order on the role. A draft stays off the live site. |

The body says what the project is. Keep employer projects off personal layers and off `scripts/profile.mjs`.

## Layers

Products stack in layers, one file each in `src/content/layers/`. The ground comes first on the page.

| Layer | Level | Holds |
| --- | --- | --- |
| `foundation` | 0 | What everything else runs on: OwenOS and the infrastructure. |
| `site` | 1 | This site, where the work shows. |
| `projects` | 2 | What I build on top. The default for a product with no `layer`. |
| `spikes` | 2 | Short bets that prove an idea or end it. Layers on the same level sit side by side. |

```yaml
---
title: Foundation   # the heading
level: 0            # 0 is the ground. Layers that share a level sit side by side
order: 1            # left to right within a level
---

The words under the heading: what this layer does for the ones above it.
```

## Stack: services, tools and languages

One file per thing I work with in `src/content/tech/`. The file name is the slug that products, write-ups and stories list under `stack`. Each gets a page at `/stack/<slug>/` that lists everything using it, and the home page's stack section lists them all.

```yaml
---
name: Terraform     # required. As its makers write it
kind: tool          # required. service | tool | language | framework | platform | protocol
href: https://developer.hashicorp.com/terraform   # required. Its own site
logo: terraform     # its brand's mark, as a Simple Icons slug (simpleicons.org). The maker's mark is fine when the product has none
---

One or two sentences on how I use it, naming the products. No version numbers, accounts or secrets.
```

After adding a `logo`, run `node scripts/logos.mjs` and commit `src/logos/`. It copies the official mark from Simple Icons (CC0); never redraw a brand's mark.

## Now: reading, studying, curious about

```sh
npm run new -- now reading "A Pattern Language" --by "Christopher Alexander"
```

```markdown
---
kind: reading               # required. reading | studying | curious
title: "A Pattern Language" # required. 100 characters or fewer
by: "Christopher Alexander" # optional
href: "https://..."         # optional
since: 2026-12-01           # required
done: 2026-12-20            # optional. Add it when finished; never delete the file
---

One line on why it's worth the time.
```

## Home page sections

Every section of the home page is one Markdown file in `src/content/home/`. The page holds no words of its own.

- **The file name is the section's anchor.** `build.md` is `#build`. Rename it and update any `href: "#build"` that points at it.
- **`order` sets its place.** Lower comes first. The hero is `0`.
- **The body is the words under the heading.** The first paragraph reads as the intro; any more read as plain text.
- **`draft: true` hides a section** from the live site. Delete the file to drop it for good.
- A section fed by a collection hides by itself while that collection is empty.

```yaml
---
title: What I’m building toward   # the heading. For the hero, each line of a |- block is its own line
label: building toward            # optional. The section's name in the sidebar; defaults to the file name
order: 1
shows: points                     # what fills the section, below
file: build.md                    # optional. The file path shown over the section; defaults to <anchor>.md
items:                            # for points, steps and keys
  - title: Agents that do the busywork.
    text: Long-running automation that does a team’s repeatable work.
actions:                          # optional buttons under the section
  - label: Read the journal
    href: /journal/               # a site path or an anchor like "#build"
---

Computers took too much of our day. I want them to give it back.
```

| `shows` | Fills the section with |
| --- | --- |
| `text` | only the body |
| `hero` | the first screen on the field (its colour follows the time of day): title, body as the lead, actions as buttons |
| `points` | `items` as statement beside reason |
| `steps` | `items` as a numbered line; `gate: true` marks the step a person approves |
| `journal` | the three latest write-ups, plus the date of the last one |
| `now` | what I'm reading and studying, from `src/content/now/` |
| `values` | everything in `src/content/values/` |
| `articles` | the posts in `src/content/articles/` |
| `products` | the products in `src/content/products/`, stacked by layer |
| `tech` | the stack in `src/content/tech/`, grouped by kind |
| `keys` | `items` as a table of keys (`title`) and what they do (`text`), beside the body. Only `keys.md` uses it, and it shows in the footer of every page rather than on the home page |

To add a section, copy a file, give it a new name and `order`, and pick `shows`. Every section but the hero gets a link in the sidebar, named by `label` (or the file name), and lights up while it's on screen. A new kind of section needs a line in `src/pages/index.astro`.

## How things age

The site rebuilds every day, so ages stay true without a commit.

- A product with no write-up in **30 days** shows as quiet.
- After **90 days**, or once its latest status is `done`, it leaves the home page. Its write-ups stay on `/journal/` and its product page.
- A finished book stays on the home page, marked finished.

The numbers live in `src/lib.ts`.

## Other content

| Content | Folder | Fields |
| --- | --- | --- |
| Values | `src/content/values/` | `title`, `story` (a file name in `articles/`), `order`, `draft` |
| Articles | `src/content/articles/` | `title`, `summary`, `published`, `topics`, `stack`, `work`, `lesson`, `order`, `draft` |
| Work | `src/content/work/` | `title`, `org`, `products`, `start`, `end`, `stack`, `order`, `draft` |
| Projects | `src/content/projects/` | `title`, `summary`, `work`, `products`, `start`, `end`, `stack`, `order`, `draft` |

The schema for all of it is `src/content.config.ts`.

## Commits

Lowercase [Conventional Commits](https://www.conventionalcommits.org/). Write-ups use `docs(journal): ...`, reading uses `docs(now): ...`. `CHANGELOG.md` is built from the commit history.
