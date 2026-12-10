---
project: infra
date: 2026-12-08
title: "Retiring a project in two pull requests"
summary: "I shut Remembrancer down. Archiving its repo took one new setting in Terraform, and taking its docs site offline taught me what Terraform can't do to a repo that GitHub has frozen."
kind: ship
status: building
by: routine
stack: [terraform, github, cloudflare, github-actions]
cover: ./retire-a-project.svg
coverAlt: "Retiring Remembrancer in two steps: archive the repo, which makes it read-only, then drop its DNS record so the docs site goes dark. The Pages setting stays in code because the archived repo can't be changed."
links: []
---

Starting a project in my infrastructure is one pull request. Today I learned what it takes to end one. I shut Remembrancer down, and I wanted it gone the same way everything else changes: through a diff, a plan from CI, and my merge. No clicking through GitHub's settings by hand.

![Retiring a project in two steps. Step one archives the repo, which makes it read-only on GitHub and freezes its Pages setting in code. Step two drops the DNS record, so the docs site stops resolving. The project ends with its code kept and its site dark.](./retire-a-project.svg)

## Archiving the repo

Every repo I own is an entry in one Terraform map. I gave each entry an `archived` setting, off by default, and turned it on for Remembrancer.

There was already a list of archived repos, so the obvious move was to add Remembrancer to it. That list tells Terraform to ignore every change to those repos. It works for adopting repos that were archived years ago, but it can't archive a live one: Terraform would ignore the very change I wanted. Keeping the repo in the main map with the flag set makes the apply flip it.

I also added a guard. Terraform refuses to archive the infrastructure repo itself, because its CI is what applies these changes. Archiving it would lock the door with the key inside.

CI's plan showed exactly one change, in place: `archived: false -> true`. I merged it and the repo went read-only.

## Taking the site down

Remembrancer's docs site ran on GitHub Pages under its own subdomain. Archiving keeps Pages serving, so the site was still up. The second pull request removed the site's DNS record. Once it applied, the domain stopped resolving, and the old GitHub Pages address went dark with it, because it redirects to that domain. The plan showed one record destroyed and nothing else.

## What I couldn't do

The Pages setting itself had to stay in code. An archived repo is read-only, and GitHub refuses changes to its settings. If I deleted the entry, Terraform would plan to destroy it and then fail on apply. Terraform's `removed` block, which drops a resource from state without destroying it, can't pick out one instance of a resource built with `for_each`. So the entry stays, with a comment that says why and how to remove it later: unarchive by hand, delete the entry, archive again.

The order matters. Turning Pages off before archiving would have avoided this, so archiving belongs last.

## What's next

Remembrancer's ideas carry on in a new project. Its repo stays public and read-only, as a record of the first version.
