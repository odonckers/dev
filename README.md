# portfolio

Owen Donckers' portfolio site: what I want to build, how I work, and what's on my bench.

Built with [Astro](https://astro.build) and styled with [domestic-ui](https://odonckers.github.io/domestic-ui/), my standards-first design system. The site changes only domestic-ui's semantic tokens and adds a few pieces of its own in `src/styles/site.css`.

## Writing and projects are Markdown

| Content | Folder | Notes |
| --- | --- | --- |
| Posts | `src/content/writing/` | `title`, `summary`, `published`, `topics`, `lesson`, `order`, `draft` |
| Projects | `src/content/projects/` | `name`, `tagline`, `status`, `stack`, `links`, `featured`, `order`, `draft` |
| Home sections | `src/content/pages/` | `interests.md` |

The schema lives in `src/content.config.ts`. A file with `draft: true` shows in `npm run dev` and stays off the built site.

## Commands

```sh
npm ci
npm run dev      # http://localhost:4321/portfolio/
npm run build    # writes dist/
npm run preview
```

`SITE` and `BASE` set the deploy origin and path. They default to GitHub Pages at `https://odonckers.github.io/portfolio/`; for a custom domain, set `BASE=/`.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes to GitHub Pages. Turn Pages on once under Settings, Pages, Source: GitHub Actions.

## domestic-ui version

`package.json` pins domestic-ui to a commit on its `main` branch. To move to a newer version, change the commit hash and run `npm install`.
