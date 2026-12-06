---
name: Berean
tagline: An open source Bible study app with Markdown notes and a study canvas, on one shared Rust core.
icon: book
status: In progress
stack: [rust, uniffi, expo, apple-platforms]
links:
  - label: Source
    href: https://github.com/odonckers/berean
order: 6
repos: [odonckers/berean]
---

Berean has a Rust workspace at its core (catalog, library, search and user data) with a UniFFI surface, an Expo app for Android and iOS, and native Apple shells for iOS and macOS.

I own the product direction. The engineering bet is one tested core with thin native shells, so every platform gets the same behavior.
