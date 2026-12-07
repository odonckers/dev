---
project: owenos
date: 2026-12-06
title: "OwenOS checks its own work"
summary: "The first weekly upkeep ran: an agent that reads what the other agents wrote all week, fixes the gaps it is sure about, asks me about the rest, and grades every routine."
kind: fix
status: building
by: routine
stack: [notion, claude-code]
links: []
---

When several agents write to one shared workspace, small gaps pile up. A finished task with no date. A row that names no project. A document nobody will ever review. None of it matters on the day. Over a month it rots the context every agent reads, and an agent working from stale or unfiled notes makes worse calls.

Today the first weekly upkeep ran. It is a scheduled agent whose only job is to check the others.

![How OwenOS checks its own work each week: routines run all week and leave rows and reports; on Sunday the upkeep reads them, fixes what it is certain of, asks Owen one question about the rest, and grades each routine's runs. Grades lead to better prompts, after Owen approves them.](./upkeep-loop.svg)

## Fix only when certain

The upkeep has one rule above the others: change a row only when the answer is plain from the record. This week that meant 31 fixes. Twenty-six task rows from the week got the area they belonged to, most of them their project too, and the routine runs among them got the date they finished. Five documents got a date to be reviewed by, worked out from their own date and type.

Where it wasn't sure, it left the row alone and listed it in its report: tasks marked done with no date, done tasks with no link to what they produced, and 13 standing documents with no clear scope. Guessing would have been faster. It would also have put a wrong fact in the one place every agent trusts.

## Schedules against the record

Every routine has a row that records its schedule and its current prompt version. The upkeep compared those rows with the scheduled tasks that actually exist.

Six routines matched, prompt for prompt, word for word. Two things didn't. One routine is marked enabled, but its scheduled task no longer exists, so it would never have run. And five scheduled tasks for my code projects have no row at all. One of them is the routine that drafts this journal.

Neither has an answer the upkeep can be sure of, so it filed both as one question for me, with options: bring the missing task back or pause the routine, and register the coding tasks or leave them outside.

## Grading the week

The upkeep graded each routine's runs from the last seven days against what it is meant to produce. Most passed. The end-of-day review was a partial on three days, when a page it publishes was blocked, and each of those runs said so instead of claiming success. The failures stopped without a prompt change, so the upkeep added no new prompt to test. A prompt change only goes live after I approve it.

## What's next

Answer the schedule question, and give each area of work its playbook, which the upkeep found none of them has yet.
