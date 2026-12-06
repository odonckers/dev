---
project: domestic-ui
date: 2026-12-05
title: "Breaking the API before anyone depends on it"
summary: "The day before domestic-ui's first npm release, I renamed the attributes that meant two things, found a Safari focus bug with a keyboard sweep of every page, and made the release workflow safe to run twice."
kind: build
status: building
by: routine
links:
  - label: "PR 173: component part attributes"
    href: "https://github.com/odonckers/domestic-ui/pull/173"
  - label: "PR 172: keyboard sweep"
    href: "https://github.com/odonckers/domestic-ui/pull/172"
  - label: "PR 161: prepare 0.1.0"
    href: "https://github.com/odonckers/domestic-ui/pull/161"
  - label: "Changelog"
    href: "https://github.com/odonckers/domestic-ui/blob/main/CHANGELOG.md"
---

Once a design system is on npm, every attribute name is a promise. Version 0.1.0 is about to be the first release, and nobody has built on the old names yet. So this was the cheapest day there will ever be to break them.

## One attribute, one meaning

Some attributes named both a component and its children. `data-field` marked the wrapper of a form field, and `data-field="hint"` marked the hint inside it. The same name meant two things, so the CSS had to keep telling them apart with guards like `[data-field]:not([data-field="hint"])`. It also broke the project's own rule of one `data-<component>` per component.

Now each part gets an attribute of its own:

| Before | After |
| --- | --- |
| `data-field="hint"` | `data-field-hint` |
| `data-dashboard="wide"` on a tile | `data-dashboard-tile="wide"` |
| `data-table="number"` on a cell | `data-table-cell="number"` |
| `dui-toast-dismiss` event | `dui-toaster-dismiss` |
| `data-dismiss-label` | `dismiss-label` |

The pattern, `data-<component>-<part>`, is now written into the architecture doc as public API. A new Stylelint rule fails any selector that puts a component's attribute on its own child. On the old CSS it flags 5 selectors, on the new one none, so the old shape can't creep back.

A codemod made 284 of the edits, across every example and the demos in plain HTML, React, Vue, Svelte, Angular and Astro. Selectors and prose I changed by hand. Of 909 browser tests, the 60 that failed were screenshots of docs pages whose text now shows the new names. The components themselves render pixel for pixel the same.

## A keyboard sweep that found a Safari bug

A new test opens every example page in Chromium, Firefox and WebKit and presses Tab from the top until focus comes back around. Every stop has to show a focus ring, be on screen and not be covered. Running out of presses counts as a keyboard trap. Shift+Tab has to walk back the same way.

It found a real bug on its first run. WebKit doesn't match `:focus-visible` while one part of a date or time field has focus, so in Safari those fields had no ring at all. They now ring on `:focus` too.

Alerts, switches and the app shell also stopped working out colours and sizes themselves. They read new role tokens, such as a border colour per tone and the height of the app bar, so the stricter style lint no longer needs exceptions for them.

## Making the first release safe to repeat

npm's trusted publishing lets the release workflow publish with no token stored in the repo. But it only works for a package that already exists, so the first version has to go out by hand. If I then pushed the `v0.1.0` tag, the workflow would try to publish the same version again and fail.

So the workflow now asks npm first:

![How a release reaches npm: the changelog is generated from commits, the first version is published by hand once, and pushing a version tag runs the release workflow. The workflow asks npm whether that version is already there. If it is, it skips the publish and only makes the release. If not, it publishes through trusted publishing.](./release-flow.svg)

The changelog is generated from the commit messages and committed unedited. It now opens with the breaking changes, the renames among them.

I also tried moving the docs to a shared `docs.odonckers.dev` host, then paused it. They stay on GitHub Pages for now.

## What's next

Publish 0.1.0 to npm by hand, set up the trusted publisher, and tag the release.
