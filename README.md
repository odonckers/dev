# dev

Owen Donckers' site: who I am, what I hold to, what I'm reading, and above all what I'm working on and why. Live at [odonckers.dev](https://odonckers.dev/).

I work in the open. Any day a project moves, it gets a write-up in the **journal**: what I did, why, and what it took, with diagrams and screenshots. Small spikes count. So do private projects: the source stays closed, the thinking doesn't.

Built with [Astro](https://astro.build) and plain CSS in `src/styles/site.css`. The page answers to Neovim keys: `j` and `k` move between sections, `:` opens a command line, and `:e journal` jumps to the latest work.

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
| Journal write-ups | `src/content/journal/<date>-<project>/index.md` | home, `/journal/`, each project page, `/journal.xml` |
| Projects | `src/content/projects/` | home, `/projects/` |
| Reading and studying | `src/content/now/` | home, `/now/` |
| Values | `src/content/values/` | home |
| Writing | `src/content/writing/` | home, `/writing/`, `/rss.xml` |
| Home page sections | `src/content/home/` | home: every heading, intro, list and button |

A file with `draft: true` shows in `npm run dev` and stays off the live site.

My [GitHub profile](https://github.com/odonckers) is built from the same files: the hero, the latest five write-ups, the projects and the values. [`scripts/profile.mjs`](scripts/profile.mjs) prints it, and [odonckers/odonckers](https://github.com/odonckers/odonckers) runs that every few hours and commits the result. Change the profile here, never there.

The terminal site is built from the same files too. See [In a terminal](#in-a-terminal).

## The end-of-day routine

A scheduled Claude Code task runs every evening. It follows [`.claude/skills/daily-journal/SKILL.md`](.claude/skills/daily-journal/SKILL.md): it checks the repos listed in each project's `repos:` field, works out what changed and why from commits, pull requests and issues, writes one draft write-up per project in my voice, adds diagrams and screenshots, and opens a pull request. I read it, edit it and merge it. Write-ups it drafted carry `by: routine` and say so on the page.

To run it by hand, open Claude Code in this repo and say "write up today", or name a date.

## Commands

```sh
npm run dev       # http://localhost:4321/
npm run build     # writes dist/; DRAFTS=1 includes drafts
npm run preview
npm run new -- journal <project> "<title>" [--kind spike] [--status shipped] [--date 2026-12-05]
npm run new -- now reading "<title>" [--by "Author"]
npm run profile   # prints the GitHub profile README
```

`SITE` and `BASE` set the deploy origin and path. They default to the root of `https://odonckers.dev/`. To serve from a subpath, set `BASE`, such as `BASE=/dev`.

## In a terminal

`term/` is the same site for SSH (`ssh term.odonckers.dev`): the same pages, sections and order, a header with the same areas, the statusline, and the same keys (`j`/`k`, `gg`/`G`, `:e journal`, Tab completion, `:q`). It's built on Vercel Labs' [tui](https://github.com/vercel-labs/tui) and compiled to a native binary with [scriptc](https://www.npmjs.com/package/scriptc).

- [`scripts/term.mjs`](scripts/term.mjs) turns `src/content` into one Markdown page per web page, in `term/build/content.ts`. It reads the files the same way as the profile script ([`scripts/content.mjs`](scripts/content.mjs)).
- [`term/app.ts`](term/app.ts) is the app: one visitor, one terminal.
- [`term/server.mjs`](term/server.mjs) is the SSH door. Anyone may log in, with any name and no password or key. Each visitor gets their own copy of the app on its own terminal, so one crash ends one visit. It runs no shell and refuses commands, file transfer and forwarding.

```sh
cd term
npm ci && sh vendor.sh   # Node 24 and clang; vendor.sh fetches tui at a pinned commit
npm run content          # src/content -> term/build/content.ts
npm start                # the app in this terminal, on Node
npm run build            # the native app, term/build/app
npm test                 # drives the server and the native app over SSH
```

To try the server, put a private key at `term/build/host-key` and run `npm run serve`, then `ssh -p 2222 localhost`.

## Deploy

`.github/workflows/deploy.yml` builds every push and pull request, and publishes `main` to GitHub Pages at odonckers.dev. It also rebuilds daily so projects go quiet on time. The `term` job builds and tests the terminal site on every pull request.

The site is moving to AWS ([odonckers/infra](https://github.com/odonckers/infra)): the web site to S3 and CloudFront (`services/aws/web/`), and the terminal site to a small server at `term.odonckers.dev` (`services/aws/term/`). Once the repo variable `AWS_ACCOUNT_ID` is set, the `aws` job syncs `dist/` to S3 and clears CloudFront's cache, then builds the terminal site for ARM with the Node it runs on ([`deploy/bundle.sh`](deploy/bundle.sh)), uploads it and tells the server to switch to it. The server runs `bin/ssh` on port 22.

## Design skills

`.claude/skills/` holds the design skills used on this site and the daily-journal skill. See its README for the lint commands to run before a design change.
