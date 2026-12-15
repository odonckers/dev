---
project: owenos
date: 2026-12-10
title: "A second coordinator, and rules that agree"
summary: "Grok joins OwenOS as a coordinator that can't change the system's shape, so first the system had to stop saying Grok was retired."
kind: design
status: building
by: routine
stack: [notion, grok]
cover: ./grok-lane.svg
coverAlt: "The shared rules feed a new Grok coordinator, which starts in shadow and then writes only its own tasks, its own documents and Fix rows for me."
links: []
---

What happens when an agent that can't change the rules reads rules that are wrong about it?

Today I brought Grok back into OwenOS as a coordinator. Every agent here reads one shared set of rules before it works: the schema of each database, and a page on how the system works. Most agents can fix that schema when it drifts. This one can't, by design. And the schema still said Grok was retired.

![The shared rules feed a new Grok coordinator. It starts in shadow, proposing until I promote it, then writes only its own task rows, its own documents, and Fix rows for me. Fix rows come back to me, and I change the rules.](./grok-lane.svg)

## A narrow lane

I asked for a prompt that would set up the coordinator inside the system's rules. It came back with a lane, not a role:

- Grok is one agent among several.
- It never changes the structure: no new properties, no new options, no reworded rules.
- It writes only its own task rows and its own outputs.
- When it finds a gap in the rules, it files a task named "Fix: …" for me instead of mending it.
- It starts in shadow. A routine in shadow proposes what it would do and acts on nothing until I promote it.

The point is a clear blast radius. If the new coordinator gets something wrong, the damage is a few rows with its name on them, not a schema every other agent depends on.

## Making the rules agree

That lane has a cost. An agent that can't fix the rules will trust them, and the rules contradicted the job. The agent list on the task database called Grok history. The routines database had no room for routines Grok runs. The how-to page left it out. An older decision to retire it still stood.

So before Grok reads anything, I had another agent fix each of those: the agent list now names Grok as active, routines may be run by it, the how-to lists it, and a new decision row replaces the old one. I didn't edit the old decision. The new one says what changed and why, so the history stays readable.

## What's next

A few places still describe Grok as retired. I left them alone until I decide what they should say. Then the coordinator runs in shadow, and I read what it proposes before it writes anything.
