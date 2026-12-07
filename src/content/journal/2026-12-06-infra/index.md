---
project: infra
date: 2026-12-06
title: "One gate in front of every release"
summary: "My projects can now publish to Homebrew and npm with no long-lived tokens, and nothing goes out until I approve the run. Adding a project to it is one line of Terraform."
kind: build
status: building
by: routine
stack: [terraform, github, github-actions, homebrew, npm]
links: []
---

Redline was ready to ship, and shipping meant publishing to Homebrew and npm. The usual way is to make an npm token and a GitHub token, paste them into the repo's secrets, and hope nobody ever leaks them. Every project that publishes adds another pair of keys that never expire.

I wanted the opposite: no stored publishing tokens, and my yes on every release, for every project, set up the same way.

## What I did

I added publishing to my infrastructure repo, the Terraform that already runs my DNS and GitHub. It starts with a public Homebrew tap, so anyone can run `brew install odonckers/tap/<name>`. Then each repo that publishes takes one line, saying whether it ships to Homebrew, npm or both.

![One line of Terraform per publishing repo creates a release environment, a deploy key for the Homebrew tap and permission to open release PRs. The repo's release job waits for Owen's yes, then updates the tap and publishes to npm with no token.](./release-gates.svg)

That line gives the repo three things:

- **A release environment** that I must approve, usable only from version tags and the main branch. Publishing jobs run inside it, so they wait for me.
- **A deploy key for the tap.** Terraform makes the key, gives the public half write access to the tap and nothing else, and hands the private half to the release environment. I never see it.
- **Permission to open pull requests**, so the repo's release workflow can keep a release PR open. Every other workflow permission stays read-only.

npm needs nothing at all. Trusted publishing lets npm check a short-lived identity token from GitHub Actions instead of a stored secret, so there is no npm token to leak.

Two guards stop the setup being misused. It refuses the infrastructure repo itself, so Terraform never manages its own approval gate. And it refuses private repos, because GitHub only enforces required reviewers on public repos on its Free and Pro plans.

## What went wrong

The first apply that added Redline failed on the deploy key's secret with a 403. I had given CI's tokens the Secrets permission, which only covers secrets stored on the repo. Secrets inside an environment fall under the Environments permission instead. Five of the six resources had applied. I changed the tokens, fixed the setup notes, and the rerun created the last one.

## Also today

Redline's website moved to its own address, redline.odonckers.dev, through the same pull-request flow as everything else.

## What's next

Redline is the first publisher. The next project that ships a package is one line away.
