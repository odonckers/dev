# Adding to the site

Most changes here are one new Markdown file. This page is the full spec, so a person or an agent can file an entry with no other context.

## The rules

- **One file per entry.** Never edit someone else's entry to add news. Write a new one.
- **Public facts only.** Write what anyone may read: what was built, shipped or learned. Leave out clients, coworkers, private projects, personal life, secrets and numbers you can't point to.
- **Plain words.** Short sentences, active voice, no hype. Say what changed and why it matters.
- **Every entry arrives as a pull request.** Owen merges it. Nothing goes live without that.
- **The build is the check.** A wrong field fails `npm run build` with a message that says which file and field.

## Log entry: what happened on a project

Path: `src/content/log/YYYY-MM-DD-<project>-<short-title>.md`

```markdown
---
project: redline            # required. A file name in src/content/projects/, without .md
date: 2026-12-04            # required. The day the work happened, YYYY-MM-DD
status: shipped             # required. building | shipped | paused | done
title: "Saved searches"     # required. One plain line, 100 characters or fewer
links:                      # optional
  - label: "PR 12"
    href: "https://github.com/odonckers/redline/pull/12"
---

Optional body: one to three sentences of Markdown on what changed and why.
```

`status` describes the project after this update:

| Status | Meaning |
| --- | --- |
| `building` | Work is under way. |
| `shipped` | Something went out to users. |
| `paused` | Set down for now, on purpose. |
| `done` | Finished. The project leaves the home page. |

The `project` must already have a file in `src/content/projects/`. To log a new project, add its project file first, in the same pull request, with `draft: true` until Owen says it can be public.

## Now entry: reading, studying, curious about

Path: `src/content/now/<short-title>.md`

```markdown
---
kind: reading               # required. reading | studying | curious
title: "A Pattern Language" # required. 100 characters or fewer
by: "Christopher Alexander" # optional
href: "https://..."         # optional
since: 2026-12-01           # required. When it started, YYYY-MM-DD
done: 2026-12-20            # optional. Add it when finished; never delete the file
---

Optional: one line on why it's worth the time.
```

## How entries age

The site rebuilds every day, so ages stay true without a commit.

- A project with no update in **30 days** shows as quiet.
- After **90 days**, or once its latest status is `done`, it leaves the home page. Its updates stay on `/log/` and on its project page.
- A finished book or course stays on the home page for **30 days**, and on `/now/` for good.

The numbers live in `src/lib.ts`.

## Three ways to file an entry

**1. Write the file.** By hand or from an agent session with access to this repo: add the file on a branch and open a pull request. Use `draft: true` to see it in `npm run dev` without publishing it.

**2. Use the script.** It checks every field and writes the file for you:

```sh
npm run entry -- log --project redline --status shipped --title "Saved searches" --link "PR 12=https://github.com/odonckers/redline/pull/12"
npm run entry -- now --kind reading --title "A Pattern Language" --by "Christopher Alexander"
```

**3. Use the workflow.** The `entry` workflow writes the file, builds the site, and opens a pull request.

- From GitHub: Actions, entry, Run workflow. It works from a phone.
- From another repo's workflow, send a `repository_dispatch`. The other repo needs a secret holding a fine-grained token with **Contents: read and write** on this repo only:

```yaml
- name: Log this release on the portfolio
  env:
    GH_TOKEN: ${{ secrets.PORTFOLIO_TOKEN }}
  run: |
    gh api repos/odonckers/portfolio/dispatches \
      -f event_type=portfolio-entry \
      -f "client_payload[type]=log" \
      -f "client_payload[project]=redline" \
      -f "client_payload[status]=shipped" \
      -f "client_payload[title]=Released ${{ github.ref_name }}" \
      -f "client_payload[link]=Release notes=${{ github.server_url }}/${{ github.repository }}/releases/tag/${{ github.ref_name }}" \
      -f "client_payload[source]=${{ github.repository }}"
```

The payload takes the same fields as the script: `type`, `project`, `status`, `kind`, `title`, `body`, `link`, `by`, `href`, `date`, plus `source`, which names the sender in the pull request.

## Other content

| Content | Folder | Fields |
| --- | --- | --- |
| Values | `src/content/values/` | `title`, `story` (a file name in `writing/`), `order`, `draft` |
| Writing | `src/content/writing/` | `title`, `summary`, `published`, `topics`, `lesson`, `order`, `draft` |
| Projects | `src/content/projects/` | `name`, `tagline`, `status`, `stack`, `links`, `featured`, `order`, `draft` |

The schema for all of it is `src/content.config.ts`.

## Commits

Lowercase [Conventional Commits](https://www.conventionalcommits.org/). Entries use `docs(log): ...` or `docs(now): ...`. `CHANGELOG.md` is built from the commit history.
