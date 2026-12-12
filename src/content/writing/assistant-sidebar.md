---
title: The sidebar that started a new architecture
summary: How an AI assistant people asked for became the first step toward micro-frontends, without asking any team to change its stack.
published: 2026-12-04
topics: [AI assistant, Micro-frontends, Architecture]
work: [watchtower-web-identity]
lesson: Know when to act, and make every step on a long road worth taking on its own.
order: 4
---

I help architect large applications and the shared libraries that many other teams build on. Today they're separate apps on one framework. They look the same, but each one is deployed on its own, across many pods and endpoints.

## Where I want us to go

Where I want us to go is micro-frontends: microservices, but for the front end. Each team would own its data and the front end that shows it, and all of it would come together in one place.

Getting there in one big re-architecture would mean asking every team to learn a new stack at the same time, and nobody would see any value until the very end. So instead of one leap, I set the goal and broke it into objectives, each a stopgap that pays for itself.

## The first step people asked for

The first one came from something people wanted: an AI assistant they could keep open in a sidebar wherever they worked.

A sidebar has to live inside a shell, a frame around the app, and that was the piece the new architecture needed first. So we built the shell to deliver the assistant. Every team got the assistant without changing its own architecture, and we got our foothold toward micro-frontends.

<!-- Owen: add where the shell stands today, how many apps or teams use it, and the next step on the path. -->
