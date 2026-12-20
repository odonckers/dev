---
title: We set out to teach observability and ended up teaching ownership
summary: Rolling out Datadog was the easy part. Getting teams who had only known logs to care how their product was used took a course, a staged rollout, and going first.
published: 2026-12-04
topics: [Platform adoption, Observability, Training]
work: [watchtower-full-stack]
lesson: The technology was never the obstacle. The people were the project, and treating them that way made it stick.
order: 5
---

We set out to give our platform better observability with Datadog. The technical setup was the easy part. The hard part was that its value wasn't obvious outside our department, and the teams who would use it had only ever known logs. To them, telemetry was something you read after an outage.

## Going first

So before asking anyone else to change, we went first. We dogfooded it on a small area, proved it worked, and wrote down everything that was hard to learn or hard to explain. Out of those notes we built a short course on the principles of observability.

## Paced for people

Then we rolled it out in stages, each paced so the people could keep up. I trained or onboarded 60+ teams. Once teams were trained and onboarded, we added more, and eventually real-user monitoring.

I also led the move of application logging from Splunk and Graylog to Datadog, and presented the live-tail versus indexed retention trade-off to the developer discipline. Teams were encouraged and excited by the transition and quickly adopted it.

## What changed

When teams could see how people used their product, they started to care about it differently. They wanted to know whether clients were using what they built. We were teaching product ownership along with observability.

As teams took that ownership, work came off our plate, which freed us to focus on architecture elsewhere.
