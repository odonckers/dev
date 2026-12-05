# Changelog

Generated from Conventional Commits.

## Unreleased

### Features

- **sky:** the field follows the reader's clock: navy at night, purple before dawn, lilac in the morning, yellow by day, coral at sunset and plum at dusk; preview any hour with `?at=21:30` or `:time 21`
- **header:** the ASCII background becomes a scene: the sun crosses the sky by day, the moon in its real phase by night, waves break on a shore, and a small figure sits on the sand and breathes; journal titles no longer surface in it

- **journal:** daily write-ups replace the one-line log: one folder per project per day, with Markdown, Mermaid diagrams and pictures, on the home page, `/journal/`, each project page and `/journal.xml`; `/log/` redirects there
- **routine:** a `daily-journal` skill that drafts each day's write-ups from the repos listed on each project and opens a pull request
- **header:** a living ASCII background on the yellow field, faded in from the right, where journal titles surface and the pointer stirs it
- **projects:** `source: closed` for private projects, `repos:` to tie a project to its GitHub repos, and cover pictures
- **home:** every home page section is a Markdown file in `src/content/home/`: heading, intro, items, buttons and order, with `shows` picking what fills it
- **new:** `npm run new` starts a write-up or a now item; it replaces `npm run entry` and the `entry` workflow

- **log:** a Markdown log of project updates, shown as `wip/` on the home page, on `/log/`, on each project page and as `/log.xml`
- **now:** reading, studying and curious-about entries on the home page and `/now/`
- **values:** a `values.md` section of design principles, each linked to the story it came from
- **vim:** `:e now`, `:e log` and `:e values`
- **entry:** `npm run entry` and an `entry` workflow that file one entry as a pull request, from the Actions tab or another repo

- **projects:** add Remembrancer and OwenOS; first real log and now entries

### Chores

- **deploy:** serve the site from the root of odonckers.dev; the repo is now `odonckers/dev`

- **skills:** vendor hallmark, taste-skill and ui-ux-pro-max into `.claude/skills/`
- **deploy:** rebuild daily so entries age on time
