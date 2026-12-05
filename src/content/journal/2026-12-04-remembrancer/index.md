---
project: remembrancer
date: 2026-12-04
title: "Remembrancer, from a name to version 0.1 in a day"
summary: "I named it, picked the license, built the recall check, had it reviewed, and merged version 0.1. Its rule: an agent recalls only what everyone listening could already see."
kind: build
status: building
cover: ./docs-site.png
coverAlt: "The Remembrancer docs site: the headline 'Memory your agents can rely on' beside a box where a visitor tries the recall rule."
links:
  - label: "PR 1: version 0.1"
    href: "https://github.com/odonckers/remembrancer/pull/1"
  - label: "PR 38: docs site"
    href: "https://github.com/odonckers/remembrancer/pull/38"
  - label: "Roadmap"
    href: "https://github.com/odonckers/remembrancer/milestones"
  - label: "Docs"
    href: "https://odonckers.github.io/remembrancer/"
---

Agents forget everything between sessions. Or they remember too much and repeat it to the wrong person. OwenOS already has many agents sharing one memory, and the question that kept coming up was simple: **who may recall what?**

Remembrancer is my answer, and this was the day it went from a name to a working version 0.1.

## Why the name

A Remembrancer was a real office. It kept records for an authority and reminded the right people of them. That second half, *the right people*, is the whole project.

## The one rule

An agent may recall a memory only if every person who will see its answer could already see that memory, and the agent's grant covers it.

Tell your agent something in a private chat with Bob, and it can use it there. Ask the same agent in a group chat that includes Alice, and the memory doesn't exist.

![The docs site's "Try the rule" box. The agent answers in the team chat with Alice and Bob, and the result reads "Not found. Alice wasn't there when Bob said it, so the agent never sees it."](./try-the-rule.png)

The check runs **inside the search**, in the SQL query itself, before anything reaches the model. Each memory has to pass every gate:

```mermaid
flowchart TD
  Q[An agent asks to recall] --> A{Was everyone listening<br/>in the room when<br/>it was stored?}
  A -- yes --> S{Can every viewer<br/>still read its sources?}
  S -- yes --> G{Does the grant cover<br/>this kind of memory?}
  G -- yes --> R[The memory comes back]
  A -- no --> N[Not found]
  S -- no --> N
  G -- no --> N
```

A missing memory and a forbidden one give the same answer, so a refusal leaks nothing.

## What went into the day

- **Research first.** How the brain sorts memory, which is why memories are stored as separate kinds: episodes, facts and intents.
- **License and stack.** AGPL-3.0 keeps self-hosting free and stops anyone reselling it closed. The server is TypeScript on Postgres, and an embedded Postgres means a NAS and a hosted service run the same code.
- **The core.** Memories, audiences, agent grants, live checks on each memory's sources, and a tamper-evident ledger of every read and write. Twelve tests try to leak a memory to the wrong person. All twelve are refused.
- **A way in.** A REST API and an MCP endpoint for agents, a small dashboard for people, and a Docker image that runs on its own.

## The bug the review caught

Before merging I had it reviewed for security. The review found that an agent could mark someone else's shared memory as *replaced*, which hid it from everyone. Nothing leaked, but a memory could be erased from other people's view by an agent that didn't own it.

Now only the owner can replace a memory. The same pass tightened rate limits, billing webhooks and input parsing. Then version 0.1 merged.

## In the open

The roadmap went up as 33 open issues in five milestones, from trustworthy recall in v0.2 to the hosted service. A daily task labels new bug reports. And the docs site went live, with the box above so anyone can try the rule for themselves.

Next is a tagged release.
