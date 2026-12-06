---
project: redline
date: 2026-12-05
title: "Redline starts over, in the terminal"
summary: "I replaced Redline's desktop app with a keyboard-first terminal app for issue trackers. It speaks one query language, loads only what's on screen, and paces every request so it never gets anyone rate-limited."
kind: build
status: building
by: routine
stack: [typescript]
cover: ./query.png
coverAlt: "Redline in a terminal: a sidebar of saved queries and projects, and a list of sample Redmine issues filtered by the query kind:bug status:any."
links:
  - label: "PR 94: the terminal app"
    href: "https://github.com/odonckers/redline/pull/94"
  - label: "Website"
    href: "https://redline.odonckers.dev/"
---

Issue trackers live in browser tabs that are slow to open, slow to search and built for the mouse. If your day already happens in a terminal, every trip to the tracker breaks your flow. And the quick scripts people write around trackers tend to hammer the API until the server slows down for everyone.

Redline started as a desktop app for Redmine. Tonight I threw that away and rebuilt it as a terminal app.

![Redline listing sample Redmine issues: the query kind:bug status:any at the top, saved queries and projects on the left, and NORMAL in the status line.](./query.png)

*Sample data from a local Redmine used for development.*

## What I built

Redline is now a keyboard-first terminal app for issue trackers, written in TypeScript on Vercel Labs' `tui` library. Redmine is the first tracker it speaks to.

- **One model for any tracker.** Projects, items (theme, epic, story, task, bug), statuses grouped by what they mean, and milestones. Several trackers can be open at once, such as a work Redmine and a personal one, with one "My work" list across them.
- **One query language.** `assignee:me status:open kind:bug updated:>-7d` runs on the server wherever the tracker allows it. Anything the tracker can't run is applied to the loaded pages and marked `≈`, so you know the answer is partial.
- **Vim keys, without modes to remember.** `j`, `k`, `gg`, `G`, counts like `5j`, `/` to filter and `:` for commands. Arrow keys work too. You only type in the query bar and the comment box, and the status line always says `NORMAL` or `INSERT`.
- **Plain config.** A TOML file where your system expects config. API tokens come only from environment variables, never from a file.

## Quiet on the network

On a tracker a whole team shares, what matters most is how little Redline asks of it.

![How Redline asks a tracker for work: the screen asks only for what's visible, the query is compiled to tracker filters (anything the tracker can't run is filtered locally and marked ≈), the cache answers at once and refreshes behind it, and the pacer lets a burst of 8 requests go, then about 60 a minute with 2 at once. When Redmine answers 429 or 503, the pacer backs off.](./request-flow.svg)

It never syncs a whole tracker. It loads the rows on screen and nothing more. Every answer is cached in memory and on disk, so the next start shows the last answer at once and a fresh one replaces it when it arrives.

Every request then waits its turn at a pacer, one per tracker. It works like a token bucket: a burst of 8 can go at once, so opening Redline feels instant, and after that requests are spaced to 60 a minute, with no more than 2 in flight. Requests a person is waiting on go before background refreshes. When the tracker says slow down, with a 429 or a 503, every request waits, for as long as the tracker asks or for a growing, jittered pause.

## What it took

The rebuild deleted far more than it added: about 50,000 lines out, about 8,000 in. It has 53 tests, and I ran it against a real Redmine 6.1 in a local container. CI also tests it against Redmine 7. A review pass at the end hardened the cache, refresh and release paths, and folded a few duplicated pieces into one place each.

It is set up to ship three ways: an npm package, native binaries for macOS and Linux, and a Homebrew formula. It also has a website, at [redline.odonckers.dev](https://redline.odonckers.dev/).

## What's next

This is a first look, ahead of the release. The terminal app isn't tagged or published yet. I'll follow up shortly with that release, and the npm package, binaries and Homebrew formula go out with it.
