---
project: odonckers-dev
date: 2026-12-06
title: "A calmer site with a terminal underneath"
summary: "The site got a new look, Calmshell: Apple's quiet product pages over a terminal layer, in the colours of my own terminal themes. It also learned to draw its own link-preview card for every page."
kind: design
status: building
by: routine
stack: [astro, typescript, css]
cover: ./home-light.png
coverAlt: "The new home page in light mode: the headline 'Hand the busywork to agents. Go talk.' with a rust block cursor, centred on fog grey, and a frosted rail on the left with Owen's photo and the pages journal, now, writing, projects and stack."
links:
  - label: "PR 17: the redesign"
    href: "https://github.com/odonckers/dev/pull/17"
  - label: "PR 18: Calmshell"
    href: "https://github.com/odonckers/dev/pull/18"
  - label: "PR 21: link previews"
    href: "https://github.com/odonckers/dev/pull/21"
---

A personal site says who you are before anyone reads a word. Yesterday mine had a sky that changed colour with the hour and a drifting field of ASCII. Today it became quieter, and closer to the tools I use all day.

![The home page in light mode: a large headline centred on fog grey, a rust button, and a frosted rail down the left with Owen's photo and the site's pages.](./home-light.png)

## What I did

I redesigned the site around two ideas: the calm of Apple's product pages, with a light terminal layer underneath.

To get the calm right I studied before drawing anything. I ran the `extract-taste` skill on Apple's developer design pages. It turns a reference into a canvas of its taste in real code: palette, type scale, spacing and the one moment that defines it. I borrowed none of Apple's fonts, images, logos or words. Inter stands in for their system face.

The colours come from my own terminal themes, Newsprint Fog by day and Charcoal Atelier by night, with one rust accent. There are no top or bottom bars. A frosted rail sits centred down the left with my photo and the site's pages. A small capsule in the bottom-left corner shows how far down you are and opens the command line.

![The same home page in dark mode, in Charcoal Atelier: light text on charcoal, the rust cursor and button, and the rail on the left.](./home-dark.png)

The terminal layer is in the details: a file path over each section (`~/README.md`), keycaps for keys, and a Spotlight-style command line that `:`, ⌘K or Ctrl+K opens. The Vim keys still work. `j` and `k` move between sections, `:e` opens a page, and `:q` still tells you to close the laptop.

This was a breaking change. The time-of-day sky I built yesterday is gone, with its ASCII field and the `:time` command.

## Calmshell

The design now has a name, Calmshell, and a write-up meant for reuse in my other projects. It maps colour roles from any light and dark terminal theme pair, and sets type, space, layout and components, with a checklist for porting it.

The same pass gave the site a new favicon, a `>` prompt and a block cursor that swaps to the dark theme with the system, and a plain title: "Owen Donckers". A copy pass took filler words out across the site and its docs.

On phones, my photo and the home link left the menu and now sit at the top of every page, so a reader can get home without opening the menu.

## A preview card for every page

Until today the site set no preview image. When I shared a link, Messages and X grabbed the first big picture on the page, which was usually a Redline screenshot.

Now the build draws a card for every page:

```mermaid
flowchart LR
  A[Build the site] --> B[Read each page's title, summary and path]
  B --> C[Satori lays out the card as SVG]
  C --> D[resvg turns it into a 1200×630 PNG]
  D --> E[The page points og:image at it]
```

![The home page's link-preview card: the file path ~/README.md, the headline with a rust cursor, the one-line pitch, Owen's photo on the right, and owen donckers_ and odonckers.dev along the bottom.](./link-preview.png)

*The card for the home page. Each page's card reads that page's own words, so there is one source for them.*

Satori and resvg draw the cards without a browser, so CI stays fast. The build drew 54 of them the day it merged. One snag: the site's mono face, Commit Mono, carries a font table that trips Satori's parser, so the loader renames that table before handing the font over.

## What it took

Five pull requests, all merged today. The redesign passed the build and both design linters: `sloplint` with no failures and three warnings left on purpose, and `copy-lint` clean. I checked home, the journal, the stack and the phone menu in light and dark at desktop and phone widths.
