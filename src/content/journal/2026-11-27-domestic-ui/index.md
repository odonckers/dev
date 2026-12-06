---
project: domestic-ui
date: 2026-11-27
title: "Docs search, a faster CI, and one markup for three frameworks"
summary: "The slowest docs test went from minutes to milliseconds, and the Vue and Svelte demos now use the same native markup as plain HTML."
kind: build
status: building
links:
  - label: "Source"
    href: "https://github.com/odonckers/domestic-ui"
---

domestic-ui bets that the browser already does most of what a design system needs. Write semantic HTML, link one stylesheet, and you're done. A bet like that has to hold up in the frameworks people actually use, so this day went to proving it.

## Same markup everywhere

The Vue and Svelte demos now use the same native markup as the plain HTML one, and pass the same accessibility checks. No wrapper components and no framework-only props. If it works in HTML, it works in the framework.

## A test suite you don't wait for

The slowest docs test dropped from 7.2 minutes to 38 milliseconds. A suite that slow gets skipped, and a skipped suite stops catching anything. Docs search came in the same day.
