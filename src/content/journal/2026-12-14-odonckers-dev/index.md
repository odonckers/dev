---
project: odonckers-dev
date: 2026-12-14
title: "Profile covers from the site's own styles"
summary: "I needed header images for X and LinkedIn that look like the site. Each one is now a small HTML page in the site's styles, rendered to PNG by one script, and the one I use also heads my GitHub profile."
kind: build
status: building
by: routine
stack: [html, css, github-actions]
cover: ./x-cover.png
coverAlt: "The X cover in use: on light paper, a rust '~/build.md' line, then 'Computers took too much of our day. I want them to give it back.' ending in a rust block cursor, with odonckers.dev in the lower right."
links:
  - label: "PR 37: X covers and profile header"
    href: "https://github.com/odonckers/dev/pull/37"
  - label: "PR 38: LinkedIn covers"
    href: "https://github.com/odonckers/dev/pull/38"
---

A profile header is a picture, so the easy path is an image editor. But then it drifts the moment the site's colours or fonts change, and nobody can tell from the repo how it was made. I wanted the headers built the same way as the site: from source, in the site's own styles, redrawn with one command.

## What I did

I drew four X headers as plain HTML pages, each 1500×500, using the site's fonts, colours and rust cursor. They share one stylesheet. A render script opens each page in a headless browser and saves it as a PNG at twice its size, so it stays sharp on dense screens. I picked the first one for X.

Later in the day I redrew the same four at LinkedIn's banner size, 1584×396. LinkedIn's profile photo is bigger and sits over the lower left, so every cover keeps its words right of 420px. The LinkedIn stylesheet imports the X one and changes only the size.

![The four LinkedIn covers stacked, each with a grey circle where the profile photo sits: the 'give it back' line, the command bar with ':q' typed in, three 'building toward' tiles, and the site's prompt beside a few of its keys.](./linkedin-covers.png)
*I checked each one with a circle where LinkedIn puts the photo.*

## How it works

![Flowchart: each cover is one HTML page in the site's styles. A render script reads the size each page sets and saves a PNG at twice that size: an X header or a LinkedIn banner. The X cover in use is also copied into the site, and the GitHub profile README links to that copy.](./covers.svg)

Each page sets its own width and height on the root element. The script reads that size, fits the browser window to it and takes the screenshot, so one script serves both sizes with no list to keep in step. Rendering the X covers again after the change gave the same pixels as before, which told me the move to one script broke nothing.

The cover in use is also served by the site, so my GitHub profile can link to it. That profile README is built from the site's Markdown and refreshed every three hours. Now it opens with the same picture as X.

## What went wrong

Wiring the header in showed the profile sync had been failing. A change two days earlier dropped two home page sections that the profile script read its headings from. The headings now live in the script itself.

## What it took

Two pull requests, both merged this afternoon.
