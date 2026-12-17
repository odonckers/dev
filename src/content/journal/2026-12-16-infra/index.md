---
project: infra
date: 2026-12-16
title: "Renaming a repo without losing its site"
summary: "One of my projects outgrew its name. Renaming its repo in Terraform would have deleted its website and dropped the custom domain. Two pull requests renamed it in place and kept the site running."
kind: fix
status: building
by: routine
stack: [terraform, github]
cover: ./rename.svg
coverAlt: "Two rows. The obvious way: rename the repo, the provider deletes its site, and a known bug drops the domain. What I did: rename in place, forget the sites without destroying them, adopt them again under the new name. Same site, nothing destroyed."
links: []
---

One of my projects changed what it is today, so its repo needed a new name, a new description and new topics. In a UI that is one text box. In Terraform it hid a trap: the repo serves a website through GitHub Pages, and renaming it the obvious way would have deleted that site.

![Two rows. The obvious way: rename the repo, the provider deletes and recreates its Pages site, and a known bug drops its custom domain. What I did: pull request 1 renames the repo in place and Terraform forgets the Pages sites without destroying them; pull request 2 adopts them again under the new name. Same site, nothing destroyed.](./rename.svg)

## The trap

Terraform tracks each resource under a key. Change the key and it sees one thing to delete and another to create. A `moved` block fixes that for the repo and its branch ruleset: it tells Terraform the old key and the new key are the same thing, so the rename happens in place. History, issues and stars stay, and GitHub redirects old links.

The Pages site is harder. The GitHub provider treats the repo name on a Pages resource as fixed: change it and the provider replaces the site. It also looks the site up by the name it has in state, which is the old one. And a known bug in the provider drops a site's custom domain when it is recreated. So "rename the repo" would really have meant "take the website down and bring it back without its address".

## What I did

I split it into two pull requests.

**The first** renamed the repo and its ruleset in place with `moved` blocks. In the same change, Terraform forgot every Pages site it managed (a `removed` block with `destroy = false`, which drops it from state and leaves it running) and adopted them again through import blocks. The renamed repo's site was left out on purpose: at plan time GitHub still knew the repo by its old name, so it couldn't be imported under the new one yet. CI's plan showed the repo and the ruleset changing in place and nothing destroyed.

**The second**, once the first had applied, added that one site back. The plan showed a single import. Its site kept serving the whole time.

A third, small change swapped the repo's topics for ones that describe what the project is now.

## Why it's worth the ceremony

The point of keeping all this in Terraform is that agents can change it by pull request and I can read every change before it happens. That only holds if the plan is honest. Here it was: it said "replace" where a UI would have said nothing, and that is the warning that made me split the change. The cost was one extra pull request.

## What's next

The project now has its own domains. Moving its site to them, and retiring its old docs address, are open pull requests waiting on me.
