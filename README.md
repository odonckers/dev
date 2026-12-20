# dev

Owen Donckers' site: who I am, what I hold to, what I'm reading, and above all what I'm working on and why. Live at [odonckers.dev](https://odonckers.dev/).

I work in the open. Any day a product moves, it gets a write-up in the **journal**: what I did, why, and what it took, with diagrams and screenshots. Small spikes count. So do private products: the source stays closed, the thinking doesn't.

Built with [Astro](https://astro.build) and plain CSS in `src/styles/site.css`. The design system is [Calmshell](https://github.com/odonckers/calmshell), now its own repo so other projects can reuse it. The page answers to Neovim keys: `j` and `k` move between sections, `:` opens a command line, and `:e journal` jumps to the latest work.

## Write something

```sh
npm ci
npm run new -- journal remembrancer "What today was about"
npm run dev        # http://localhost:4321/, drafts included
```

`npm run new` makes a folder in `src/content/journal/` with the fields filled in and a short outline. Write in the `index.md`, drop pictures next to it, and delete `draft: true` when it's ready. [CONTRIBUTING.md](CONTRIBUTING.md) has the full guide: fields, diagrams, screenshots and what stays out.

## Everything is Markdown

| Content | Folder | Shows on |
| --- | --- | --- |
| Journal write-ups | `src/content/journal/<date>-<product>/index.md` | home, `/journal/`, each product page, `/journal.xml` |
| Products | `src/content/products/` | `/products/`, each product page |
| Projects | `src/content/projects/` | each project page, the work history |
| Values | `src/content/values/` | home |
| Articles | `src/content/articles/` | home, `/articles/`, `/rss.xml` |
| Home page sections | `src/content/home/` | home: every heading, intro, list and button |

A file with `draft: true` shows in `npm run dev` and stays off the live site.

My [GitHub profile](https://github.com/odonckers) is built from the same files: the X cover image, the hero, the latest five write-ups, the products and the values. [`scripts/profile.mjs`](scripts/profile.mjs) prints it, and [odonckers/odonckers](https://github.com/odonckers/odonckers) runs that every few hours and commits the result. Change the profile here, never there.

## The end-of-day routine

A scheduled Claude Code task runs every evening. It follows [`.claude/skills/daily-journal/SKILL.md`](.claude/skills/daily-journal/SKILL.md): it checks the repos listed in each product's `repos:` field, works out what changed and why from commits, pull requests and issues, writes one draft write-up per product in my voice, adds diagrams and screenshots, and opens a pull request. I read it, edit it and merge it. Write-ups it drafted carry `by: routine` and say so on the page.

To run it by hand, open Claude Code in this repo and say "write up today", or name a date.

## Commands

```sh
npm run dev       # http://localhost:4321/
npm run build     # writes dist/; DRAFTS=1 includes drafts
npm run preview
npm run new -- journal <product> "<title>" [--kind spike] [--status shipped] [--date 2026-12-05]
npm run new -- now reading "<title>" [--by "Author"]
npm run profile   # prints the GitHub profile README
```

`SITE` and `BASE` set the deploy origin and path. They default to the root of `https://odonckers.dev/`. To serve from a subpath, set `BASE`, such as `BASE=/dev`.

## Deploy

`.github/workflows/deploy.yml` builds every push and pull request, and publishes `main` to GitHub Pages at odonckers.dev. It also rebuilds daily so products go quiet on time.

## Design skills

`.claude/skills/` holds the design skills used on this site and the daily-journal skill. See its README for the lint commands to run before a design change.
