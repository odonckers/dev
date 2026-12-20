---
name: botd
tagline: A backing daemon for bots. Your own bots, on your own inference, on machines you control.
status: Pre-release
stack: [rust]
links:
  - label: Site
    href: https://botd.sh
  - label: Source
    href: https://github.com/odonckers/botd
order: 1.5
repos: [odonckers/botd]
---

botd is an open-source Rust backing daemon for AI bots and agents. It runs on hardware you own, such as a laptop, a home server or a NAS, and calls the inference provider you choose. Memory stays in plain files you own. Each bot has explicit permissions and a queryable audit log, so a household or a team can share bots. The UI is terminal-first, and there is zero telemetry.

It is built on open protocols, including the Agent Client Protocol and the Priming memory standard. The goal is to make AI agents an OS-level service, running on machines you control.
