---
project: odonckers-dev
date: 2026-12-07
title: "The site says hello first"
summary: "The home page used to open with a slogan. Now it opens with my name and a hello, and the GitHub profile follows. Calmshell, the design behind the site, also moved out to a home of its own."
kind: design
status: building
by: routine
stack: [astro, css]
cover: ./home-light.png
coverAlt: "The home page in light mode: the headline 'Hi, I'm Owen' with a rust block cursor, the one-line intro under it, two buttons, and the frosted rail with Owen's photo on the left."
links:
  - label: "PR 24: say hello first"
    href: "https://github.com/odonckers/dev/pull/24"
  - label: "PR 22: Calmshell moves out"
    href: "https://github.com/odonckers/dev/pull/22"
---

The first thing on the page was a slogan: "Hand the busywork to agents. Go talk." It said what I believe, but a stranger had to read past it to learn whose page this was. Today the headline became a hello.

![The home page in light mode: "Hi, I'm Owen" in large type with a rust block cursor, the intro line below, and the buttons "See what I'm building" and "Read how I work".](./home-light.png)

*The home page after the change. The intro under the name still carries the mission.*

## What I did

The headline now reads "Hi, I'm Owen". The line under it stays the same: what I do, and why, in one sentence. The slogan is gone from the page rather than moved, because that sentence already says the same thing in plainer words.

The GitHub profile README is built from the site's own Markdown, so it changed too. It used to print the slogan in bold under its own "Hi, I'm Owen". That line is gone, so the profile and the site now open the same way. The profile syncs on a schedule, so nothing there needed editing by hand.

The link-preview card for the home page reads the page's own title, so it picked up the hello on the next build with no extra work.

## Calmshell moves out

Calmshell, the design I named yesterday, now lives on its own so my other projects can use it. The long design notes in this repo shrank to a pointer.

The site still carries its own copy of the styles. Moving it onto the shared package is next: it would pick up a few contrast fixes and drop about 300 lines of CSS and the site's own Vim key handling.
