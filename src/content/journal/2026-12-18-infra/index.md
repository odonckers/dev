---
project: infra
date: 2026-12-18
title: "Three repos, two ways in"
summary: "Two new repos and one I already had all joined my Terraform in a day. New ones get created; the old one had to be adopted without Terraform touching it. One of the new ones also publishes packages, so it got a release gate only I can open."
kind: build
status: building
by: routine
stack: [terraform, github, github-actions]
cover: ./repos.svg
coverAlt: "Three repos each arrive in one pull request: a new repo is created, an existing fork is imported unchanged, and a publishing repo is created with a release gate. All three go through the same step: CI posts the plan, I merge, CI applies."
links: []
---

Every repo I own is supposed to live in my infrastructure code. That's how agents can change repo settings by pull request, and how I can see who changed what. A repo made by hand in GitHub's web page breaks that promise, and a drift check says so. Today three repos needed a place in the code, and they didn't all come in the same way.

## Created from nothing

The first was a new repo for my agent skills. Each repo is one entry in a map: a description, topics, and which GitHub features are on. Adding the entry makes Terraform create the repo.

One setting matters more than it looks. I ask GitHub to make a first commit when it creates the repo. An empty repo has no main branch, and with no main branch there is nothing to open a pull request against. With that first commit in place, even the repo's very first code arrives by pull request, the same way as everything after it.

## Adopted, not recreated

The second repo already existed: a fork I use to publish an extension to an app's store. The store's publish flow pushes a branch to my fork and opens a pull request upstream from it. I had made the fork by hand, so the drift check kept flagging it as unmanaged.

Terraform's answer to "this already exists" is an import: tell it the resource is already out there, under this name, and it reads the live settings instead of making a new one. The catch is that my map entry has to match what's live. If it says something different, the first apply would quietly "fix" the fork's settings, and the publish flow might stop working. So the entry copies the live description and settings. The plan showed one import and nothing to change on the fork itself. The only additions were the two security settings every repo of mine gets: vulnerability alerts and automatic security updates. Terraform took over the fork without changing how it works.

## A gate for publishing

The third was a new repo for another of my projects: client packages in several languages that will go out to npm and PyPI. A repo that publishes needs more than the repo itself. It joined my list of publishers, which gives it two things:

- A **release environment** that only I can approve. A release job waits there until I say yes, so no agent can ship a package on its own.
- A **deploy key** that lets the release job commit to main, stored as a secret in that environment, so only an approved run can use it.

PyPI's trusted publishing and Go's version tags need nothing extra from Terraform, so the plan stayed small.

## What it took

Three pull requests, each a few lines. CI posted a plan on each one, and each apply passed after I merged. The plans were the real review: 3 resources to add for the skills repo, 1 import and 2 adds for the fork, and 10 adds for the publishing repo and its release pieces. None of them changed or destroyed anything that already existed.

## What's next

The package repo still needs its npm and PyPI projects linked to the release environment. That is a one-time step on their sites, not something Terraform can do.
