---
project: odonckers-dev
date: 2026-12-04
title: "A portfolio you drive like Neovim"
summary: "I built this site as a Neovim buffer: a statusline, j and k between sections, and a working command line where :q tells you to go talk to someone."
kind: build
status: building
cover: ./keys.png
coverAlt: "The keys table on the home page: j and k, gg and G, the colon command line, :e journal, :e now, :e redline, :time 21, the question mark and :q."
links:
  - label: "PR 1: the site"
    href: "https://github.com/odonckers/dev/pull/1"
  - label: "PR 2: a living record"
    href: "https://github.com/odonckers/dev/pull/2"
---

Most portfolios read like a brochure. I wanted mine to feel like the place I work all day: a terminal with Neovim open.

## A page that answers to the keys

The page is styled as a buffer. Headings and controls are set in Commit Mono, reading text in Atkinson Hyperlegible Next. A statusline sits at the bottom and follows you down, showing a mode badge, the "file" you're in, and how far down the page you are, the way Neovim shows `Top`, `42%` and `Bot`.

Each section of the page carries a file name, like `keys.md` or `writing/`. As you scroll, the statusline picks the last section whose top has passed a line a third of the way down the screen. `j` and `k` jump to the next or previous section, and `gg` and `G` go to the ends.

`:` opens a command line. It is a small `<dialog>` with one input, so focus and Escape behave as a browser expects. `:e` opens any project or post by name, and Tab completes the name. Typos get Neovim's own error, `E492: Not an editor command`.

![The command line open at the bottom of the home page, with ":e remembrancer" filled in by Tab and the statusline badge reading COMMAND.](./command-line.png)

And `:q` gets the line the whole site is about: *You can't quit a web page. You can close the laptop, though. Go talk to someone.*

## Extra, never required

All of it is a layer on top. With scripting off, the page reads top to bottom and every link works. The keys ignore you while you're typing in a field, and never fire with Ctrl, Alt or Cmd held, so browser shortcuts still work.

## A record that keeps itself

The second half of the day made the site a living record instead of a snapshot. What I'm reading, the values I build by, and short updates from each project all became Markdown files, one per item. `CONTRIBUTING.md` is the full spec, written so an agent with no other context can add to the site. An update that names a project the site doesn't list fails the build, so nothing slips in by accident. Everything arrives as a pull request that I merge.

The site also rebuilds every day, so "quiet for 30 days" stays true without anyone touching it.

Next, the short updates grow into a proper journal.
