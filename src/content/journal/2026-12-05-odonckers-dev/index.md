---
project: odonckers-dev
date: 2026-12-05
title: "A sky that follows your sunset, and a journal that writes itself up"
summary: "The site moved to odonckers.dev, its one-line log became a daily journal, and its colour now follows the sun where you are, from lilac at dawn to navy at midnight."
kind: build
status: building
cover: ./sky-through-the-day.png
coverAlt: "Six copies of the home page at different hours in New York: purple before dawn, lilac after sunrise, yellow at noon, coral before sunset, plum at dusk and navy at night."
links:
  - label: "PR 6: odonckers.dev"
    href: "https://github.com/odonckers/dev/pull/6"
  - label: "PR 7: the journal"
    href: "https://github.com/odonckers/dev/pull/7"
  - label: "PR 8: the sky"
    href: "https://github.com/odonckers/dev/pull/8"
---

A site about getting people off their screens should know what time it is where you are. Yesterday's version was always noon. Today it learned to follow the sun.

The picture at the top is the same page at 6:45, 7:30, noon, 4:15, 4:45 and 9 PM in New York today.

## Your sunset, without asking where you are

Asking for someone's location to colour a web page would be rude. But the browser already knows the reader's time zone, like `America/New_York`, and a time zone is a rough place on the map.

So a build script reads the system's time zone database and writes one small file, `zones.txt`, with the latitude and longitude of each zone's main city: 542 zones in about 12 KB. In the browser, the site looks up the reader's zone and runs NOAA's sunrise equation for today. For New York today that gives 7:05 and 4:28, which match the published times.

![How the site picks its colour: the browser's time zone gives a rough place, which gives today's sunrise and sunset, which places the current time between 0 and 1 of the day or the night. That position blends two of eleven colour stops into the field colour, and the field colour picks dark or light text. A pinned hour from :time or ?at= can stand in for the clock.](./sky-flow.svg)

Daylight runs from 0 at sunrise to 1 at sunset, and the night does the same until the next sunrise. Each has a colour stop at every 0.1, eleven in all: lavender, pink, peach, yellow through the middle of the day, amber, orange, coral. Then plum, violet, navy through the night, indigo, and purple before dawn. Between stops the site blends in OKLCH, a colour space where equal steps look like equal steps, and takes the short way round the hue wheel, so pink never swings through green on its way to peach.

A short winter day in Oslo and a long summer day in Sydney both get the whole palette, just stretched or squeezed to fit.

### Text that stays readable

A coloured background is only as good as the text on it. For every frame the site works out the contrast of near-black and near-white ink against the field, and picks the better one. The stops are tuned so the field turns dark at sunset and light at sunrise, and never sits in the muddy middle where neither ink reads well. Ink stays at 6.7:1 or better all day.

The script is plain JavaScript inlined in the page's head, so the first paint already has the right sky. No flash of noon at midnight.

## A sun and a moon made of characters

Yesterday's header was a flat field. Today it has weather. Behind the headline, a grid of characters drifts in two layers of slow waves, the second bent by the first so the shapes never quite repeat. Where the field runs dense, titles from the journal surface and scroll past.

By day a still sun with eight short rays sits right of the headline. At night it is a crescent moon, cut by a second disc that bites out the shadow. A ripple pulses out from it. It runs at 12 frames a second, pauses when it is off screen or the tab is hidden, and holds one still frame for anyone who prefers reduced motion.

![The home page at 9 PM: a navy field, an ASCII crescent moon right of the headline, and the statusline answering :q with "You can't quit a web page. You can close the laptop, though. Go talk to someone."](./night-and-quit.png)

To see it at any hour, type `:time 21` on the command line, or add `?at=21:30` to the address. `:time` on its own goes back to your clock.

## What it took

My first try at the sky was a whole scene: a sea, a shoreline and a figure. It was too much, and it fought the words. I went back to the drifting field and added one thing to it, the sun or the moon. The first colours were also too coarse: a few points with big jumps between them, on a clock that ignored the season. A stop every 0.1 and the real local sunset fixed both.

## The journal, and the routine behind it

The other half of the day turned yesterday's one-line updates into this journal. Each entry is a folder with a write-up and its pictures, one per project per day. Main diagrams are drawn with a diagram skill skinned to the site's colours and fonts, and the SVG is inlined so it follows light and dark. Mermaid works for quick sketches.

Every home page section is now a Markdown file too, with its place, heading and contents in the front matter, so changing the page never means touching code.

Each evening a scheduled agent reads the day's commits and pull requests in each project's repos, drafts a write-up for every project that moved, and opens one pull request. I read it, fix what's off, and merge. This write-up was done by hand, so the routine will leave it alone.

The site also moved to its own domain today, odonckers.dev.

Next: screenshots for the projects that still lack them.
