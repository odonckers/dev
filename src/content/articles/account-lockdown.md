---
title: Nobody thinks about their account in a crisis
summary: We were asked for a lock button. We built a workflow for the people who are there when an account is compromised.
published: 2026-12-04
topics: [Identity, Workflow design]
work: [watchtower-full-stack]
lesson: The technical part is rarely the hard part. The hard part is designing for the moment people are in.
order: 2
---

The request sounded simple: give people a fast way to lock down their account if someone outside may have gotten into it. Locking an account is a solved problem; any identity platform can do it. So I didn't start with the lock. I started with the moment.

## Mapping the moment

When I mapped what happens when an account is compromised, two things stood out.

The person it happened to, who did nothing wrong, is not thinking about accounts or sessions right then. They're worried. And the first person to act often isn't them at all. It's someone else in the organization who has just heard that something happened, sometimes over a phone call.

## Changing the question

That changed the question. We weren't designing a lock button. We were designing for real people in a stressful moment, most of whom would never open a settings page.

So we built workflow plus software. Anyone involved can record the person's real-world state, even straight from a phone call, and the account's state and access follow from it. The person comes first, and the account follows the person.

<!-- Owen: add a sentence or two on how you brought the team from "add a lock button" to designing the workflow, and the result: how fast a lockdown happens now, who can act, how it has held up. -->
