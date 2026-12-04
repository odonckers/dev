# portfolio

Owen Donckers' portfolio site: what I want to build, what I hold to, how I work, and what I'm working on right now. Live at [odonckers.github.io/portfolio](https://odonckers.github.io/portfolio/).

Built with [Astro](https://astro.build) and plain CSS in `src/styles/site.css`. The page answers to Neovim keys: `j` and `k` move between sections, `:` opens a command line, and `:e now` jumps to the current work.

## Everything is Markdown

| Content | Folder | Shows on |
| --- | --- | --- |
| Values | `src/content/values/` | home, `values.md` |
| Writing | `src/content/writing/` | home, `/writing/` |
| Log of project updates | `src/content/log/` | home `wip/`, `/now/`, `/log/`, each project page, `/log.xml` |
| Reading and studying | `src/content/now/` | home `now.md`, `/now/` |
| Projects | `src/content/projects/` | home, `/projects/` |

[CONTRIBUTING.md](CONTRIBUTING.md) is the spec for each kind of entry, including how to file one from another repo. A file with `draft: true` shows in `npm run dev` and stays off the live site.

## Commands

```sh
npm ci
npm run dev       # http://localhost:4321/portfolio/
npm run build     # writes dist/; DRAFTS=1 includes drafts
npm run preview
npm run entry -- log --project redline --status building --title "..."
```

`SITE` and `BASE` set the deploy origin and path. They default to GitHub Pages at `https://odonckers.github.io/portfolio/`. For a custom domain, set `BASE=/`.

## Deploy

`.github/workflows/deploy.yml` builds every push and pull request, and publishes `main` to GitHub Pages. It also rebuilds daily so entries age on time. `.github/workflows/entry.yml` turns a form or a `repository_dispatch` into a pull request with one new entry.

## Design skills

`.claude/skills/` holds the design skills used on this site, with the lint commands to run before a design change. See its README.
