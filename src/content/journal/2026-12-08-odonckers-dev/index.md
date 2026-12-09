---
project: odonckers-dev
date: 2026-12-08
title: "Calmshell gets its own page"
summary: "Calmshell, the design system I pulled out of this site, now has its own project page, so its work shows up in this journal under its own name."
kind: build
status: building
by: routine
stack: [astro, markdown]
links:
  - label: "PR 26: list Calmshell as a project"
    href: "https://github.com/odonckers/dev/pull/26"
---

Calmshell started as this site's design. Two days ago it moved to its own repo so other projects can use it. But the site still only mentioned it on its own project page, so anything I did in the new repo had nowhere to land.

## What I did

I gave Calmshell a project file of its own. It sits in the projects layer right after domestic-ui, marked pre-release, with links to its docs and source.

The file lists Calmshell's repo in its `repos:` field. That field is how the evening routine that writes this journal knows which repos belong to which project. A day of work in the Calmshell repo now gets its own write-up instead of being folded into the site's, or dropped.

Two smaller links close the loop. The site's project page now links "Calmshell" to the new page, and the CSS page in the stack says the site is styled through Calmshell. The GitHub profile README rebuilds from the same Markdown every three hours, so it picked Calmshell up on its own.

## What's next

Calmshell is still early. Its class names may change before 1.0, and the next write-up about it should come from its own repo.
