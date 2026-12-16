# Changelog

Generated from Conventional Commits.

## Unreleased

### Fixes

- **profile:** the GitHub profile builds again: it broke when the home page lost its “working on” and “What I build” sections, so those two headings now live in the script; Watchtower's Login and Documents stay out of its project list, as on the site
- **layout:** headings sit close to what they label: a project's Journal heading no longer touches its card, month headings on `/journal/` sit 24px over their cards, and a diagram under a write-up heading starts at the same 16px as text; project pages start their Journal 64px after the body, not 96px
- **layout:** a journal card on a project page keeps its own summary size instead of taking the page's lead size

### Features

- **projects:** Conventions, a public repo for Owen's coding style and preferences, joins the foundation layer as a draft; the journal routine writes up work in `odonckers/conventions`
- **social:** the four covers at LinkedIn's banner size, 1584×396, in `social/linkedin-cover/`; `social/render.mjs` renders every cover at its own size
- **social:** four X cover images in Calmshell, 1500×500 HTML saved as 3000×1000 PNGs, in `social/x-cover/` with a script that renders them; the one in use is served at `/social/x-cover.png` and heads the GitHub profile README
- **home:** drops the “working on” and “What I build” sections, which the journal and projects pages cover; the footer is one band: `:q`, the keyboard words (in place of “Close the laptop…”) and the links on the left, the keys table on the right, at about 40% of its old height on desktop
- **nav:** a LinkedIn link beside X and GitHub in the sidebar and footer; its mark comes from Simple Icons 13.21.0, the last release that had it
- **footer:** the keys table closes every page, above `:q`, so `?` and `:help` jump to it in place; the home page drops its “How I work” section (the articles page covers it) and the hero's second button opens `/articles/`
- **nav:** ⚠ the sidebar lists every home section and marks the one in view as you scroll; journal, articles and projects sit under a hairline below them. `/stack/` is now a home section with the full list and redirects there; `/now/`, the reading section and the run.log section are gone (`/now/` redirects home); each section takes a short `label` for the sidebar
- **work:** a “Where I’ve worked” section on the home page shows Owen's roles as a timeline down the left, latest at the top, one block per organization, a rust dot while a role is held; each role links the products worked on in it (`projects:`) and shows the articles that came out of it as cards (`work:` in an article); one Markdown file per role in `src/content/work/`, with `:e work` to jump there; a tech page shows the roles that used it
- **orgs:** an org can be an `employer` as well as an `owner`; Watchtower is one, with Login and Documents as its closed-source projects; employer projects stay out of the layers and "What I run"
- **articles:** ⚠ writing is now articles: `/articles/`, `src/content/articles/`, the nav, `:e articles` and the RSS title; `/writing/` and each old post address redirect
- **stack:** adds C# and .NET, Duende IdentityServer, OpenID Connect and OAuth 2.0, ASP.NET Core Razor, Angular, Kubernetes, Android, Kotlin, Jetpack Compose, Datadog and OpenTelemetry
- **projects:** Textor shows as an organization Owen runs, on `/projects/`, the home page and its own page at `/orgs/textor/`, with a screenshot of textorhq.com; Mordant replaces Remembrancer as a Textor project with a screenshot of its docs site, and its page sends readers to its posts on the Textor blog instead of repeating them; a project with an `org` can't list `repos`, so the journal routine never writes it up
- **home:** the home page headline is now “Hi, I’m Owen”, and the GitHub profile README opens with the same hello and the intro
- **share:** links to the site get a preview card of their own in Messages, X and other chats: Owen's photo beside the page's title and summary on Newsprint Fog, with the file path on top and the rust cursor; `src/og/` draws one per page after each build from the page's own tags, so nothing else needs updating

- **sky:** ⚠ the time-of-day sky and its ASCII field, `:time`, `?at=` and `scripts/zones.mjs` are gone
- **design:** a redesign that pairs Apple's calm with a terminal: Inter on fog-grey tiles with one rust accent, mono file paths over each section, a centred headline, Owen's photo at the top of the rail (and of the phone menu), a column centred between the rail and the right edge, with no right-hand margin, grouped lists with chevrons, no top or bottom bar: the areas sit on a frosted rail centred down the left (behind a corner menu on phones), the scroll position and the `:` button sit in the bottom-left corner, and a Spotlight-style command line that ⌘K or Ctrl+K also opens; the look comes from an `extract-taste` canvas of Apple's developer design pages in `taste/apple-developer/`, and the colours are Owen's Rex terminal themes, Newsprint Fog by day and Charcoal Atelier by night
- **nav:** each header link to an area of the site carries a small square-cornered icon in the favicon's style; X and GitHub sit beside the name, after a short rule, as their marks alone; the résumé link is gone for now; the `draw-icons` skill and `ICONS.md` keep new icons in step
- **stack:** each service, tool and language shows its brand's mark before its name, on `/stack/`, the home page and its own page; marks come from Simple Icons via `node scripts/logos.mjs` and a tech file names one with `logo:`
- **projects:** projects stack in layers: OwenOS and infrastructure as the foundation, this site on them, and projects beside spikes on top; each layer is a Markdown file in `src/content/layers/` and a project names its `layer`
- **stack:** a `/stack/` section and home page section for the services, tools and languages I work with, one Markdown file each in `src/content/tech/`, with a page per item listing what uses it; a project's `stack` now lists slugs that link there, and write-ups and stories can list them too; `:e stack` and `:e <slug>` open them
- **profile:** the GitHub profile groups projects by layer and lists the stack

- **profile:** `npm run profile` prints the GitHub profile README from the site's Markdown (hero, latest five write-ups, projects, values, drafts left out); odonckers/odonckers rebuilds it on a schedule
- **sky:** the field follows the sun where the reader is: sunrise and sunset come from their time zone (no location prompt), with a colour stop at every 0.1 of the day and of the night, blended in between: lilac at sunrise, yellow by day, coral at sunset, plum, navy through the night and purple before dawn; preview any hour with `?at=21:30` or `:time 21`; `node scripts/zones.mjs` refreshes the zone map
- **header:** a steady sun by day or crescent moon by night sits in the ASCII field, and the pulse ripples out from it; the pointer no longer moves the ripple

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

### Documentation

- **journal:** add odonckers.dev as a project, with write-ups for 2026-12-04 (the Neovim keys and command line) and 2026-12-05 (the sky, the ASCII sun and moon, the journal)

### Chores

- **deploy:** serve the site from the root of odonckers.dev; the repo is now `odonckers/dev`

- **skills:** vendor hallmark, taste-skill and ui-ux-pro-max into `.claude/skills/`
- **deploy:** rebuild daily so entries age on time
