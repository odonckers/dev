---
project: skills
date: 2026-12-18
title: "A docs skill that learns from its first review"
summary: "I wanted agents to make the calls I make about docs: what kind of page this is, where it goes, what it's called. I wrote that down as a skill, ran it on a real docs site, and fed everything my review changed back into it the same day."
kind: build
status: building
by: routine
stack: [claude-code, markdown]
cover: ./loop.svg
coverAlt: "Research becomes the skill, which runs on a real docs site. My review of the result goes back into the skill as new rules and scripts."
links:
  - label: "PR 1"
    href: "https://github.com/odonckers/skills/pull/1"
  - label: "PR 2"
    href: "https://github.com/odonckers/skills/pull/2"
  - label: "PR 3"
    href: "https://github.com/odonckers/skills/pull/3"
---

Docs go wrong slowly. A how-to grows a paragraph of theory, a spec picks up a tip about the UI, two pages define the same term a little differently. An agent asked to "write the docs" makes each of those calls on the spot, and makes them differently each time. I wanted it to make them the way I would, so I wrote them down.

## A new home for know-how

My conventions repo already says how I like work done. This is a different thing: know-how for one kind of work, which any project can install whether or not it follows my conventions. So it got its own repo, set up as a Claude Code plugin marketplace like the conventions one. Each skill is still a plain `SKILL.md` folder, so other agents can copy it in.

## The first skill: information architecture

The skill decides where a page goes and what kind of page it is. It doesn't touch sentence style.

Its spine is [Diátaxis](https://diataxis.fr/): ask whether the reader is studying or working, and whether the page is about doing or knowing. That gives four types (tutorial, how-to, reference, explanation). If two sections of one page answer differently, the page mixes types and should split.

On top of that, it keeps three tracks apart:

- **User docs**, the four types above.
- **Specs**, the rules a second implementation must follow. The test for every sentence: would another implementation break, or be insecure, if it ignored this? If not, it isn't spec. Uppercase MUST and SHOULD appear there and nowhere else.
- **Rationale**: dated decision records that never change once accepted, plus "why" pages that sum them up.

The rules come from reading Diátaxis, Every Page is Page One, DITA, the IETF's RFC style guides, the MCP and LSP specs, ADRs and Rust's RFC process. Each one is cited in the skill's sources file.

A Node script, using only the standard library, takes stock of a docs folder: every page with its title, links in and out, orphans, folders with no index page, and keywords used outside specs.

## The first run changed it

I ran the skill on a real docs site, one I maintain, and reviewed what it did. My review changed the plan several times. Rather than remember those calls for next time, I put them in the skill:

- **Each object has one home.** One Providers page with a section per provider, not a page per plan.
- **Builders are a second audience.** People who build on a project's protocols get their own section: a page that routes by what they build, a tutorial client, how-tos and the specs.
- **Project material stays in the repo.** Roadmap, plans and contributing notes are for people who read them where they work, so the site links to them instead of hosting them.
- **One naming pattern, everywhere.** One noun per top-level section, in reading order. Verb titles for task pages, noun titles for the rest. "Get started" next to "Architecture" reads as no plan.

Most of that restructure was moving pages, and moving pages by hand was the riskiest step: every relative link to and from a page has to change. So the skill now has a second script that moves pages or folders, rewrites the links on both sides, updates mentions of the old paths elsewhere in the repo, and prints the redirects the site needs. It has a dry-run mode. One bug showed up straight away: it rewrote a generated file inside a hidden folder, so it now skips dot folders.

The inventory got sharper too. A page under a `spec/` folder now counts as a spec, so a spec with no keyword line gets flagged. On the site I ran it against, that caught five specs the old check missed.

The script tests went from 6 to 13 over the day, and CI runs them on every pull request.

## What's next

The loop in the diagram is the point. Each time the skill runs and I correct it, the correction becomes a rule or a script, so the next run starts where my review left off.
