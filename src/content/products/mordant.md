---
name: Mordant
tagline: Memory for AI agents, modelled on how people remember. Any agent can pick up where another left off, and it recalls only what every person who will see its answer may already see.
status: In progress
stack: [typescript, postgres, mcp, docker]
org: textor
links:
  - label: Docs
    href: https://docs.mordant.app
  - label: Source
    href: https://github.com/TextorHQ/mordant
order: 2
cover: ./mordant.png
coverAlt: "The Mordant docs site: the drop mark and wordmark, the kicker 'A Textor project' and the headline 'Memory for agents, modelled on a mind.' beside buttons to run it yourself or connect an agent."
---

Agents forget everything between sessions, or they remember too much and repeat it to the wrong person. And the memory they do keep is locked inside one vendor's product. Mordant is one memory that any agent can use, over MCP or HTTP, so the context you give it stays yours.

It keeps what agents learn the way a person does: what happened, what is known, and what was promised, as separate kinds of memory. Every recall runs an authorization check inside the search. A memory comes back only if every person who will see the answer was in the audience when it was recorded, can still read its sources, and the agent's grant covers it. A missing memory and a forbidden one look the same, so a refusal leaks nothing. And each person can see every memory an agent holds about them, and where it came from.

It started here as Remembrancer, grew out of OwenOS, and moved to Textor as Mordant. It runs as one Docker image on your own machine or NAS, or as a hosted service. It is licensed AGPL-3.0, so self-hosting stays free and anyone who runs it as a service must share their changes.
