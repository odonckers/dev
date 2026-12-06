---
name: odonckers.dev
tagline: This site. A portfolio you drive like Neovim, whose colour follows the sun where you are, and whose every word is a Markdown file an agent can write.
icon: terminal
status: Running
stack: [astro, typescript, css, markdown, github-actions]
links:
  - label: Site
    href: https://odonckers.dev
  - label: Source
    href: https://github.com/odonckers/dev
layer: site
order: 8
repos: [odonckers/dev]
cover: ./odonckers-dev.png
coverAlt: "The home page at noon: a yellow field with the headline 'Hand the busywork to agents. Go talk.' and an ASCII sun drawn in characters to its right."
---

A portfolio usually goes stale the week after it ships. I wanted one that stays true without me tending it, and that feels like the tools I use all day.

So the page behaves like a Neovim buffer. A statusline follows you down and names the "file" you're in. `j` and `k` move between sections, `gg` and `G` jump to the ends, and `:` opens a real command line: `:e remembrancer` opens a project, Tab completes, `:time 21` shows the sky at 9 PM, and `:q` tells you to close the laptop and go talk to someone. With scripting off, every page still reads and every link works.

The colour of the page follows the sun where the reader is. The site guesses their place from the browser's time zone, works out today's sunrise and sunset, and blends between eleven colour stops for the day and eleven for the night: lilac at dawn, yellow at noon, coral at sunset, navy at midnight. Behind the headline, a field of characters drifts like weather, with a sun or a crescent moon drawn in it and words from the journal surfacing where it runs dense.

Every word on it is Markdown. The home page's sections, the projects, the reading list and the daily journal are each a file in the repo, checked by a schema at build time. An evening routine drafts the day's write-ups as a pull request, and nothing goes live until I merge it. The site rebuilds daily, so a project's age stays true without a commit.
