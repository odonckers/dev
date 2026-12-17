---
project: owenos
date: 2026-12-16
title: "Which instructions are really rules"
summary: "OwenOS had grown 47 written instructions for agents. I sorted them by who enforces each one: 12 can be rules the tool holds, 15 the tool already does, and 20 need judgment and stay as words."
kind: design
status: building
by: routine
stack: [notion, claude-duet]
cover: ./rules.svg
coverAlt: "47 instructions in OwenOS sorted three ways: 12 become Duet rules, 15 are already Duet's default, 20 stay in OwenOS. An audit check compares the rules with the catalog."
links: []
---

One of my channels asked today whether it could add a rule. That's a Claude Duet feature I hadn't used: a standing rule the tool itself holds, rather than a line of prose an agent has to read and remember. It raised a better question. How much of what I've written in OwenOS for agents is really a rule in disguise?

![Flowchart: 47 instructions written as prose in OwenOS are sorted by who enforces them. 12 become Duet rules that the tool itself holds; 15 are already Duet's default behaviour, so their text can go; 20 stay in OwenOS because they need judgment. An audit check, still in testing, compares the live rules with the catalog.](./rules.svg)

## Sorting the instructions

An instruction in a document is a request. The agent has to find it, read it and choose to follow it. A rule in the tool applies whether or not anyone reads it. So I went through every instruction OwenOS gives its agents, 47 of them, and asked who would enforce each one.

- **12 fit a Duet rule.** One was already in place. The other 11 are proposed, waiting for my yes.
- **15 are Duet's default.** The tool already behaves that way, so the text only adds reading.
- **20 stay in OwenOS.** They need judgment, like how far an agent may go alone in an area of my life. No switch can hold that.

The list lives in Notion as a catalog, one row per instruction. Two copies of a rule will drift, so I added a step to the audit that checks my setup: compare the rules Duet holds with the catalog. That step is in testing. The live audit hasn't changed yet.

## Finishing yesterday's moves

Last night I decided that questions for me belong on the task that needs the answer, not on a separate queue. Today that went through. The 14 rows that were waiting on me were sorted: 10 became tasks where the work lives, and 4 were already settled and closed. Every scheduled routine got a new prompt version that asks on its task, and the old versions were retired, so the history stays readable.

The board I built yesterday is gone. It showed everything at once, but I didn't like living in it, and keeping it fresh took its own scheduled copy job. I'd rather have fewer things to maintain.

A smaller change in the same spirit: each channel's description now says what the channel is, in plain words, instead of whose it is. An object should describe itself.

## What's next

Say yes or no to the 11 proposed rules, then move the audit step from testing to live once it has run cleanly.
