---
name: odonckers.dev
tagline: This site. A calm, bright portfolio you drive like Neovim, and whose every word is a Markdown file an agent can write.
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
coverAlt: "The home page: the headline 'Hand the busywork to agents. Go talk.' centred on fog grey, with Owen's photo and the site's pages on a rail down the left."
---

A portfolio usually goes stale the week after it ships. I wanted one that stays true without me tending it, and that feels like the tools I use all day.

The design is [Calmshell](/projects/calmshell/), now its own project: the calm of Apple's product pages with a terminal underneath. Pages sit on soft tiles in the colours of my Rex terminal themes, Newsprint Fog by day and Charcoal Atelier by night. A rail down the left holds the site's pages, and a capsule in the bottom-left corner shows how far down you are. There are no top or bottom bars.

The page answers to Neovim keys. `j` and `k` move between sections, `gg` and `G` jump to the ends, and `:` or ⌘K opens a command line. `:e remembrancer` opens a project, Tab completes, and `:q` tells you to close the laptop and go talk to someone. With scripting off, every page still reads and every link works.

Every word on it is Markdown. The home page's sections, the projects, the reading list and the daily journal are each a file in the repo, checked by a schema at build time. An evening routine drafts the day's write-ups as a pull request, and nothing goes live until I merge it. The site rebuilds daily, so a project's age stays true without a commit.
