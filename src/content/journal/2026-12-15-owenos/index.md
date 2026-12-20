---
product: owenos
date: 2026-12-15
title: "One front door for every agent"
summary: "My asks were spread across chats, coding sessions and a separate bot. Now one main chat takes every ask and routes it, and OwenOS in Notion is the memory behind all of it."
kind: design
status: building
by: routine
stack: [notion, claude-duet, claude-code]
cover: ./front-door.svg
coverAlt: "An ask goes to one main chat, which routes it to a channel, a code project or a scheduled task. All three read and write OwenOS in Notion."
links: []
---

By this morning I had too many doors. Plain chats for some work, Claude Code sessions for code, a separate set of Grok bots for coordination, and each kept its own memory. Asking "where did that go?" meant checking four places. The question for the day: what if every ask went through one door, and the memory sat behind all of them instead of inside any one?

![An ask goes to one main chat, which acts as chief of staff and routes it to a channel for an area of life, a code project for one product, or a scheduled task. All three read and write OwenOS in Notion, the one shared record of tasks, decisions and values.](./front-door.svg)

## Channels and projects

The front door is now a Claude Duet main chat. It acts as chief of staff: it reads the ask, picks where it belongs, and tells me where it went.

It routes to two kinds of place, and the line between them took the most thought. I compared Notion's [A New Shape for Work](https://www.notion.com/a-new-shape-for-work), which is about a shared context for a team, with Warp's take on the [software factory](https://www.warp.dev/articles/what-is-a-software-factory), which is about a line that turns specs into shipped code. They answer different questions, so I kept both:

- **A channel** is a standing context for one area of my life. It holds that area's threads and its scheduled tasks.
- **A project** is a software factory for one product. It has a repo, its own rules, and agents that open pull requests. This site is one.

Scheduled upkeep moved into the channel or project it serves, so each routine runs next to the work it looks after. The Grok bots retired. Everything they did now has a place in Duet.

## Memory lives in one place

The rule I care most about: Notion is the memory, not the agent. Each agent keeps only how to reach OwenOS. Facts, decisions and who I am go in the shared record, so any agent, today's or next year's, can pick up the same context. I started the move by carrying what my old chats knew into OwenOS, so the agents' own memory can be cleared.

The same pass made working in the open a rule for all work, not just this site. It follows the values I wrote for Textor ([VALUES.md](https://github.com/TextorHQ/values/blob/main/VALUES.md)): open by default, portable, people's information held in trust, evidence for claims, people in charge. Every agent's instructions now point to that one rule.

## Fewer places to answer

Earlier I built an evening review and a decision queue, where agents parked questions for me. In use they felt clunky: one more page to visit, away from the work. Both are gone, along with the routine that fed them. Now a task that needs me stops and asks on the task itself, in the thread where the work is.

## A board for all of it

With every ask in one place, I could finally see it all at once. I built an OwenOS page: a kanban board with a swim lane per channel and per project, plus pages for my working values, standing documents and memory. It reads Notion live, and dragging a card saves back to Notion.

The hard part was the other half. A page can't read Duet threads or Claude Code sessions, so a scheduled task copies a dated snapshot of them into the page's own data store. The board is only as fresh as that last copy, and it says so. I built it once, then rebuilt it on a sturdier data template the same evening.

## What's next

A few channels are still half set up, and the snapshot task needs to point at the rebuilt board. Then a week of living in it to see whether one door holds up.
