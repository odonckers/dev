---
name: Remembrancer
tagline: An open source memory platform for AI agents. Any agent can pick up where another left off, and it recalls only what every person who will see its answer may already see.
icon: drawer
status: In progress
stack: [typescript, postgres, mcp, docker]
links:
  - label: Docs
    href: https://odonckers.github.io/remembrancer/
  - label: Source
    href: https://github.com/odonckers/remembrancer
order: 2
repos: [odonckers/remembrancer]
cover: ./remembrancer.png
coverAlt: "The Remembrancer docs site: the headline 'Memory your agents can rely on' beside a box where a visitor tries the recall rule."
---

Agents forget everything between sessions, or they remember too much and repeat it to the wrong person. And the memory they do keep is locked inside one vendor's product. Remembrancer fixes each of these. It is one memory that any agent can use, so the context you give it stays yours and stays reliable.

It stores episodes, facts and intents as separate kinds of memory, modeled on how people sort what they remember. Every recall runs an authorization check inside the search. A memory comes back only if every person who will see the answer was in the audience when it was recorded, can still read its sources, and the agent's grant covers that kind of memory. A missing memory and a forbidden one look the same, so a refusal leaks nothing.

The name comes from a real office: a Remembrancer kept records for an authority and reminded the right people of them. It grew out of OwenOS, where many agents already share one memory and the next question was who may recall what.

It ships two ways from the same code. Anyone can run it as a Docker image on their own machine or NAS, with no outside services. A hosted version, where anyone can sign up, comes next. It is licensed AGPL-3.0, so self-hosting stays free and anyone who runs it as a service must share their changes. The roadmap and bug reports live in the open on GitHub.
