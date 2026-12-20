---
product: infra
date: 2026-12-14
title: "Making a CI check binding"
summary: "One of my repos checks its code against an architecture spec in CI, but nothing stopped a push that skipped it. A branch ruleset, kept in Terraform like everything else, now makes the checks a rule."
kind: build
status: building
by: routine
stack: [terraform, github, github-actions]
cover: ./ruleset.svg
coverAlt: "Flowchart: a change to the main branch meets a branch ruleset kept in Terraform. A pull request merges once two checks pass, with no approval needed. Direct pushes, deleting the branch and force-pushes are refused."
links: []
---

A check that can be skipped is advice, not a rule. One of my newer repos keeps a spec of its architecture next to the code, and CI checks the code against it on every change. But the main branch still took direct pushes, and no check had to pass before a merge. An agent in a hurry could go around the whole thing.

## What I did

I added a branch ruleset to my infrastructure code. It sits on the repo's default branch and says three things:

- Changes arrive by pull request.
- The build check and the architecture check must both pass.
- The branch can't be deleted or force-pushed.

It applies to me and to agents alike. That's the point: the same gate for everyone who writes to the repo.

## The trade-offs

**No approvals.** Most rulesets require a reviewer. I'm the only maintainer, and GitHub won't let the author of a pull request approve it, so requiring one would lock me out. The checks are the reviewer here.

**A chicken and egg.** The required checks come from a CI workflow that isn't on the main branch yet. It lives on the branch where the repo's new version is being built. A pull request from that branch runs the checks, so it can still merge. Any other pull request into main waits until it does. I chose that over leaving main open in the meantime.

**Opt in, not blanket.** The ruleset is built from a list of repos, so another repo can join by adding one entry. Repos that have no checks yet stay as they are, rather than getting a rule they can't meet.

## What it took

One pull request. CI's plan showed a single ruleset to create and nothing else, and the apply passed when I merged it this morning. I had worried that the read-only token CI plans with might not be allowed to see rulesets; the plan read it fine.
