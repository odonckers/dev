---
name: Calmshell
tagline: A design system for sites that read like a calm product page and drive like an editor. One stylesheet, one script, no build.
status: Pre-release
stack: [css, html]
links:
  - label: Docs
    href: https://calmshell.odonckers.dev
  - label: Source
    href: https://github.com/odonckers/calmshell
order: 4.5
repos: [odonckers/calmshell]
---

Most sites pick a side. A product page is calm and bright but slow to move around. A terminal is fast but hard to read. Calmshell gives a site both.

The calm comes from Apple's product pages: bright grounds, soft tiles, one accent and a lot of air. The shell is the terminal underneath: file-path eyebrows, a block cursor, Neovim keys and a `:` command line. The page reads as a product page first, and the terminal shows only where the machine is part of the story.

It started as the design of this site and moved to its own repo so other projects can use it. It is plain CSS in cascade layers, so your own styles always win, plus one script for the keys. Colours come from a pair of terminal themes, and a script maps any light and dark pair onto the tokens. Another checks every ink against every ground it can sit on, in both schemes.

Every docs page is tested in a browser: it must pass an accessibility audit in light and dark, fit a 320px screen, and answer to every key. It is MIT licensed and early, so class names may change before 1.0.
