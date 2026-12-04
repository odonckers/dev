---
name: Remembrancer
tagline: A memory platform for AI agents. Memories are typed the way the brain sorts them, and an agent recalls only what every person who will see its answer may already see.
status: In progress
stack: [Postgres, OpenFGA, OAuth, MCP]
order: 2
---

Agents forget everything between sessions, or they remember too much and repeat it to the wrong person. Remembrancer is built to fix both.

It stores episodes, facts and intents as separate kinds of memory, modeled on how people sort what they remember. Every recall runs an authorization check inside the search, so an agent working for one person can't surface what another person told it in private.

The name comes from a real office: a Remembrancer kept records for an authority and reminded the right people of them. It grew out of OwenOS, where many agents already share one memory and the next question was who may recall what.

The first version targets a self-hosted Docker setup and a hosted service, and it will be open source.
