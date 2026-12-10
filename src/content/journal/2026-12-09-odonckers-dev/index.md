---
project: odonckers-dev
date: 2026-12-09
title: "One home for each project's updates"
summary: "Some of my work now belongs to Textor, a company with its own blog. The site learned to show an organization and its projects, and to send readers to that blog instead of telling the same story twice."
kind: build
status: building
by: routine
stack: [astro, typescript, css]
cover: ./what-i-run.png
coverAlt: "The 'What I run' section of the projects page: a card for Textor with a screenshot of its home page, the line 'A lab for what agents remember', and links to its site, blog and GitHub."
links:
  - label: "PR 28: Textor and Mordant"
    href: "https://github.com/odonckers/dev/pull/28"
---

When a project grows up and moves into a company, where does its story live? Remembrancer, my memory service for agents, is now Mordant, and Mordant belongs to Textor, a company I run that posts its own updates. If this site kept writing up Mordant every evening, the same day would be told twice, in two voices, and the two would drift apart.

## What I did

I gave the site a new kind of thing: an organization. Textor gets its own Markdown file, with its name, a tagline, links and a screenshot of its home page. It shows under the project layers as "What I run", and has its own page at `/orgs/textor/` listing its projects. `:e textor` opens it from the command line.

![The 'What I run' section on the projects page: a Textor card with a screenshot of textorhq.com, its tagline, and links to its site, blog and GitHub.](./what-i-run.png)

Mordant replaced Remembrancer as a project that names Textor as its organization. Its page has an Updates section that points to Mordant's posts on the Textor blog instead of copying them.

![Mordant's project page: Docs and Source buttons, then an Updates section that says Mordant posts its updates on the Textor blog and links to them.](./mordant-updates.png)

The old Remembrancer project file and its cover are gone. Its mentions on the stack pages, the "now" page and the OwenOS page now say Mordant. I kept the December 4 Remembrancer write-up as history; it now files under Mordant.

## How it works

The rule that matters is a schema check. A project that names an organization may not also list repos.

![Flowchart: a project file goes through a build check. If it names an organization, its updates live on that organization's blog and the project page links there. If not, it lists its repos, which the evening routine reads to write the journal on this site.](./update-routes.svg)

That one line keeps the two homes apart. The evening routine that writes this journal only reads repos listed on project files. A project under Textor lists none, so the routine never sees it, and the build fails if someone adds them by mistake. The org file also carries the address where its projects' posts live, so each project page can build its own link to the blog.

## What it took

One pull request, merged this morning. The build passed with 62 pages, both design linters stayed where they were, and the GitHub profile README, which is built from the same Markdown, now lists Mordant.

The screenshots of Textor's site and Mordant's docs came from local builds of their public repos, since my build machine couldn't reach the live sites.
