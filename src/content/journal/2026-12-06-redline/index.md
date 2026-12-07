---
project: redline
date: 2026-12-06
title: "Redline 0.2.0 ships, and releases itself from now on"
summary: "The terminal rebuild went out as Redline 0.2.0, with binaries for macOS and Linux and a Homebrew formula. Releases now start from a pull request I merge, not a tag I push by hand."
kind: ship
status: building
by: routine
stack: [typescript, github-actions, homebrew, npm]
links:
  - label: "Release 0.2.0"
    href: "https://github.com/odonckers/redline/releases/tag/v0.2.0"
  - label: "PR 96: publish without stored tokens"
    href: "https://github.com/odonckers/redline/pull/96"
  - label: "PR 98: release from a release PR"
    href: "https://github.com/odonckers/redline/pull/98"
  - label: "Website"
    href: "https://redline.odonckers.dev/"
---

Last night I rebuilt Redline as a terminal app and said the release would follow shortly. Today it went out. Getting it out was the smaller job. The bigger one was making sure the next release takes no ritual at all.

## What shipped

Redline 0.2.0 holds the terminal rebuild and the change that makes it load only what's on screen instead of syncing every issue. It is a minor bump, not a major one, because Redline is before 1.0, where a breaking change moves the middle number.

```sh
brew install odonckers/tap/redline
```

The release has native binaries for macOS and Linux, on ARM and Intel, with a checksum beside each one. The Homebrew formula lives in my new shared tap, and its homepage now points at the website.

npm is the one gap. The package isn't on npm yet, and npm can only set up trusted publishing for a package that already exists. So the npm job skipped itself with a warning this time. Once I publish the first version by hand and link it, later releases go out with no token. The steps are in `docs/releasing.md`.

## No stored tokens

Releases now run inside a release environment that my infrastructure repo sets up. The Homebrew job pushes the formula to the tap with a deploy key that can write there and nowhere else. The npm job publishes with a short-lived identity token from GitHub Actions. Both wait until I approve the run.

## Releases from a pull request

Before today, a release started when I pushed a version tag by hand. That is easy to get wrong: a typo in the tag, a tag on the wrong commit, a changelog that wasn't updated. Now the tag is CI's job, and my go-ahead is merging a pull request.

![How Redline releases itself: every push to main runs a version check. If the version is new, CI tags it, builds four binaries, waits for Owen's approval, then updates the Homebrew tap and npm. Otherwise CI opens or updates a release PR, and Owen merging it is the next push to main.](./release-flow.svg)

On every push to main, a workflow asks one question: does the version in `package.json` have a tag yet?

- **No.** A release PR just merged. CI tags it and starts the release.
- **Yes.** CI looks at the commits since the last tag. If they call for a new version, it opens or updates a pull request called `chore: version X`, with the version bumped and the changelog entry in its description.

git-cliff picks the version from the commit messages. Before 1.0, a breaking change bumps the minor version and anything else the patch. I checked that against the new rules: a `fix` after 0.2.0 gives 0.2.1, and a `feat!` gives 0.3.0.

One detail forced the design. npm's trusted publishing checks which workflow file made the request, and that has to be the one npm trusts. A release started any other way couldn't publish to npm, so the hand-tag trigger is gone. The release workflow now only runs when the release-PR workflow calls it.

There is one trade-off. A pull request opened with the workflow's own token doesn't start CI, so the release PR shows no checks. It only changes version files, and main's CI already covers the code.

## How it went

The new workflow merged at 4:10 PM. Because `package.json` already said 0.2.0 and nothing was tagged, its first run tagged v0.2.0 and released it with no hand-made tag. Every job passed: four binaries, the GitHub release, the Homebrew tap, and npm by skipping.

## What's next

Publish the first npm version by hand and link trusted publishing, so 0.2.1 goes to npm on its own.
