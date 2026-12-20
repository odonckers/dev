---
product: odonckers-dev
date: 2026-12-12
title: "A shorter home page, and a sidebar that knows where you are"
summary: "The home page had ten sections, and half of them repeated a page that already existed. I cut it to five, made the sidebar follow you down the page, and folded the keyboard help into one footer that closes every page."
kind: design
status: building
by: routine
stack: [astro, typescript, css, markdown]
cover: ./sidebar.png
coverAlt: "The sidebar while the home page shows the stack section. It lists building toward, values, stack and work history, with stack marked by a rust tick and bold text; journal, articles and projects sit below a line."
links:
  - label: "PR 32: work history"
    href: "https://github.com/odonckers/dev/pull/32"
  - label: "PR 33: sidebar tracks every section"
    href: "https://github.com/odonckers/dev/pull/33"
  - label: "PR 34: keys on every page"
    href: "https://github.com/odonckers/dev/pull/34"
  - label: "PR 35: one-band footer"
    href: "https://github.com/odonckers/dev/pull/35"
---

How much should a home page say when every part of it already has a page of its own? Mine had ten sections. "What I'm working on" repeated the journal. "How I work" repeated the articles. "What I build" repeated the projects page. A reader scrolling it got each story twice, and the sidebar only named some of them, so it couldn't tell you where you were.

## What I did

Four pull requests, merged one after another this afternoon.

- **Work history.** A new kind of content: one Markdown file per role, with its organization, dates and the tools it used. The home page draws them as a timeline under "Where I've worked", and each tool's page now lists the roles that used it. `:e work` jumps there. The same pull request renamed "writing" to "articles", since "writing" was too close to "journal"; old `/writing/` links redirect.
- **A sidebar that tracks every section.** The sidebar lists each home section, and the one in view gets a rust tick and bold text as you scroll. From any other page each name links back to that section. Journal, articles and projects, the parts with pages of their own, sit below a hairline. The standalone `/stack/` page and `/now/` went away; both redirect.
- **Keys on every page.** The "Built for the keyboard" card moved off the home page and into the footer, so `?` and `:help` work wherever you are. A LinkedIn link joined X and GitHub.
- **One-band footer, five sections.** I dropped the three sections that repeated other pages, and rebuilt the footer as a single band: `:q` and the links on the left, the keys on the right.

![Two columns. Before, the home page had ten sections. After, it has five: hi, building toward, values, stack and a new work history. Working on, how I work and what I build were dropped because other pages cover them; reading and the run log were removed; keys moved into a footer on every page.](./home-sections.svg)

## How it works

Each home section is a Markdown file with an `order` and an optional `label`, the short name the sidebar shows. One function decides which sections show, and both the page and the sidebar call it, so they can't disagree. Removing a section is deleting its file. The data behind the old "now" section stays, so adding its file back brings it back.

The sidebar watches which section is on screen and marks it. On short screens it hangs from the top with tighter rows, so it clears the command bar in the corner.

![The sidebar while the home page shows the stack section: building toward, values, stack and work history, with stack marked by a rust tick and bold text; journal, articles and projects sit below a hairline.](./sidebar.png)

## What it took

The footer is where the numbers moved; scroll to the bottom of this page to see it. On `/journal/` at 1440×900 it went from 1196 to 455 pixels tall, and on a phone from 1497 to 900, which also stopped the colophon from sitting under the corner buttons.

One small snag: the icon set I use for brand marks dropped LinkedIn's logo in its version 14, so the logo script pins the last release that still had it.

## What's next

Screenshots for the projects that still lack them.
