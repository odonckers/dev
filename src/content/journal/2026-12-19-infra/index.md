---
project: infra
date: 2026-12-19
title: "One project, four new repos"
summary: "One of my projects is breaking into parts, and each part needs its own repo before any code can move. Four repos joined my Terraform today, and one list decided what each could publish."
kind: build
status: building
by: routine
stack: [terraform, github, github-actions, homebrew, rust]
cover: ./repos.svg
coverAlt: "Flowchart: four new repos go through the publisher list in Terraform. Two apps get Homebrew and cargo publishing, 14 resources each. A library gets cargo only, 11 resources. The shared docs look is not a publisher and gets 3 resources."
links: []
---

When a project outgrows one repo, the code is the easy part to move. The hard part is everything around it: CI, release keys, the gate that stops an agent from shipping on its own. One of my projects is splitting up, and today I made the new repos it needs, before any code moves into them.

## Why split

The project is a daemon with a terminal client and a memory server bundled in. Both move out into repos of their own, each built only on the project's public client package. The daemon then ships no front end of its own, and the terminal client becomes a worked example that anyone writing a front end can copy.

The project's agent loop moves out too, as a library. The daemon will pull it in like any other program would, and an app can use it with no daemon at all.

Last, every one of these repos will get its own docs site. They should look the same and link to each other, so the shared look becomes a package in a fourth repo.

## What I did

Each new repo is one entry in a map in my Terraform. Each starts with a first commit, so there is a main branch to open pull requests against, and the code arrives by pull request like everything after it. All four names share the project's prefix, so the family is easy to spot in a list.

What a repo can publish comes from a second list: one line per publisher, with a flag for each place it ships to. The flags decide which release pieces Terraform builds.

![Flowchart: four new repos go through the publisher list in Terraform. Two apps get Homebrew and cargo publishing, 14 resources each. A library gets cargo only, 11 resources. The shared docs look is not a publisher and gets 3 resources.](./repos.svg)

- **The two apps** ship to my Homebrew tap and to crates.io, like the daemon does. Each got the repo and its two security settings, a release environment that only runs from main or a tag and waits for my approval, workflow permissions, two deploy keys (one for the tap, one for release commits) and three secrets in that environment. That's 14 resources each.
- **The library** ships to crates.io only. A library has nothing to install, so it has no Homebrew formula and no tap key: 11 resources. Its Swift package goes out as a file on a GitHub release, which needs nothing from Terraform.
- **The docs look** publishes nothing through this list. It got the repo and its security settings: 3 resources.

## What it took

Three pull requests. CI posted a plan on each: 28 resources to add for the two apps, 11 for the library, 3 for the docs repo, and nothing to change or destroy. Each apply passed after I merged.

## What's next

The code moves wait for the project's next release. Each docs site's Pages setup and DNS records land with that site's first deploy, not before, so nothing points at a site that doesn't exist yet.
