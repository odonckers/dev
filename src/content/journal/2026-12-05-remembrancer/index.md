---
project: remembrancer
date: 2026-12-05
title: "A glass mind for the docs site, tried and set aside"
summary: "I tried giving the docs site a person drawn in characters, with glowing pathways where the brain is and fluted glass in front. It worked, and I closed it without merging."
kind: spike
status: building
by: routine
cover: ./glass-mind.png
coverAlt: "The tried Remembrancer landing page: a person in profile drawn in monospace characters behind ribbed glass, violet lines glowing where the brain is, and a frosted panel where a visitor tries the recall rule."
links:
  - label: "PR 46: the glass mind (closed)"
    href: "https://github.com/odonckers/remembrancer/pull/46"
  - label: "Docs"
    href: "https://odonckers.github.io/remembrancer/"
---

Yesterday's docs site explained Remembrancer. I wanted it to sell it too. Can a page about memory show a mind remembering, and forgetting when it should?

## What I tried

A person in profile, drawn in monospace characters, fills the hero. Where the brain sits, a network of violet pathways glows and pulses run along it. The figure moves a little, like a rustle.

The figure is tied to the "Try the rule" demo. In the chat with Bob, one memory node in the brain is lit. Switch to the team chat that includes Alice, and it goes dark, because Alice wasn't there when Bob said it.

![The tried landing page: a person drawn in characters behind ribbed glass, violet pathways lit where the brain is, and the recall demo beside it showing "Recalled. Everyone listening, you and Bob, heard it first hand."](./glass-mind.png)

*Built from the closed branch. The live docs site is unchanged.*

Over the figure sits a pane of fluted glass. Each vertical reed squeezes a wider slice of the figure behind it, with a lit edge, a shaded edge and a slow reflection sweeping across. The demo and the rule tiles became frosted glass panels, and on a mouse a reflection follows the pointer. The docs pages kept the palette, showed the figure faintly behind the contents, and cross-faded between pages with native view transitions.

## What it cost

The figure is plain canvas 2D with no libraries, about 400 lines. Speed was the first problem. With canvas `shadowBlur` making the glow, the figure needed more than the whole main thread on a machine without a GPU. Dropping `shadowBlur` brought it to 23%, or 48% with the fluted glass on. It pauses when it is off screen or the tab is hidden, and draws one still frame for anyone who prefers reduced motion.

## Where it landed

I closed the pull request without merging it. The docs site stays as it went live yesterday, and the branch is still there if I come back to the idea.
