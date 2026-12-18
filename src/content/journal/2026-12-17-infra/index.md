---
project: infra
date: 2026-12-17
title: "Releases that skip the pull request, and Dependabot everywhere"
summary: "A release that needs a pull request holding only a changelog is ceremony. My infra code now lets an approved release job commit straight to main, and turns on Dependabot for every active repo."
kind: build
status: building
by: routine
stack: [terraform, github, github-actions]
cover: ./release.svg
coverAlt: "Flowchart: I start a release by hand. The run waits for my approval. Once approved, the job commits the version and changelog and tags it, pushing with a deploy key. The branch ruleset lets only that key past, and the binaries and packages publish from the tag."
links: []
---

The last release of one of my repos needed a pull request that held nothing but a version bump and a changelog. Nobody reviews that. It's a second button to press, and it trains me to merge pull requests without reading them. I wanted releases to commit straight to main, as the default for every repo that publishes.

The catch is that main is locked. Every change arrives by pull request with its checks passing, for me and for agents alike. So the question was how to let exactly one thing through.

## What I did


For each repo on my list of publishers, Terraform now creates:

- **A release key.** A deploy key with write access to that one repo. Its private half lives in the repo's release environment, which only opens when I approve a run.
- **A bypass for deploy keys** on the main branch's ruleset. The release key is the only deploy key on these repos, so only an approved release job can push without a pull request.
- **No pull requests from workflows.** I turned off the setting that lets GitHub Actions open them, so a release pull request can't creep back.

My approval in the environment is the go-ahead. The release job writes the version and changelog, commits it, tags it, and pushes both. Everything else, binaries and packages, builds from the tag. Redline and one other repo moved to the new flow the same afternoon. The first real test is the next release.

## Dependabot on every repo

Next I turned on Dependabot alerts and security updates for every active repo, 40 of them, as Terraform resources rather than clicks. A new repo gets both by default when it joins the list. Archived repos are left out, since GitHub refuses changes to them. The plan said 80 to add and nothing to change or destroy, and the apply matched.

Security updates follow each repo's own Dependabot settings and keep exact pins exact, so repos on my `save-exact` rule stay pinned.

A few settings have no API on a personal account: grouped security updates, and the switches that turn all this on for new repos. I set those by hand and wrote them down in the README, so the code says what it can't do.

## The rest of the day

- **Required checks.** Six more repos now require the shared conventions check before a merge, next to their own CI. The [conventions write-up](/journal/2026-12-17-conventions/) has that story.
- **Publishing credentials.** Releases that publish to Homebrew, crates.io or the Raycast Store get their tokens from Terraform, scoped to the release environment and rotated by bumping a date. Adding a repo is one line.
- **A fresh start for one repo.** I renamed one repo's old fork to keep its history, made it private, and created a clean repo in its place with its docs site on a new domain.

Fifteen pull requests merged. Each one's plan ran in CI before the merge and applied after it.
