---
project: redline
date: 2026-12-17
title: "Releases without the release pull request"
summary: "Eleven days ago Redline started releasing from a pull request I merge. Today that pull request went away: approving the release run is the go-ahead, and the version commit lands straight on main."
kind: build
status: building
by: routine
stack: [github-actions, npm, homebrew]
links:
  - label: "PR 102: release straight to main"
    href: "https://github.com/odonckers/redline/pull/102"
  - label: "PR 101: adopt conventions"
    href: "https://github.com/odonckers/redline/pull/101"
---

On December 6 I moved Redline's releases from a tag I pushed by hand to a pull request I merge. It was better, but the pull request held only a version bump and a changelog. There was nothing to review, so merging it was a ritual, and I'd rather not train myself to merge without reading.

## What changed

The release pull request is gone. The release workflow now runs by hand from main, and its first job waits on the `release` environment. Approving that is the go-ahead. The job then:

1. Runs `npm version`, which writes the version file and `CHANGELOG.md`.
2. Commits `chore(release): vX.Y.Z` straight to main and tags it.
3. Pushes both with a deploy key that main's ruleset lets through.

The binaries, the GitHub release, npm and Homebrew all build from that tag, as before. The key and the ruleset bypass come from my [infra code](/journal/2026-12-17-infra/), which also stops workflows from opening pull requests, so the old flow can't come back by accident.

One thing moved with it: npm's trusted publishing names the workflow allowed to publish, so it now has to name the release workflow instead of the old one. The release docs say so.

## Also today

Redline was the first repo to adopt my shared [conventions](/journal/2026-12-17-conventions/): synced editor settings, exact version pins, and a check that pull request titles and commits are lowercase Conventional Commits.

## What's left

The new flow passes `actionlint`, but it hasn't run end to end. The next release is the first real test.
