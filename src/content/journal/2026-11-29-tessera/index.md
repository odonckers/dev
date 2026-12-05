---
project: tessera
date: 2026-11-29
title: "Proved the composition loop in a browser"
summary: "A prototype where the interface is composed for each question, checked against a registry, and retried until it passes. 47 tests cover retry and fallback."
kind: spike
status: building
---

Tessera is a question I keep coming back to: what if an operating system was built around shared information instead of separate apps, and the interface was composed for whatever you're asking right now?

That only works if a composed interface can be trusted. So this spike tested the smallest loop that could prove it:

```mermaid
flowchart LR
  Q[A question] --> C[Composer fills a layout]
  C --> V{Registry validator}
  V -- fails --> C
  V -- passes --> H[Browser host runs it]
  V -- gives up --> F[Safe fallback]
```

A **registry** says which pieces exist and how they fit. A **composer** fills a layout and retries until the validator accepts it. A **browser host** runs the result. 47 tests pass, including the retry and fallback paths.

It is still a concept. But the loop holds, which was the thing I needed to know first.
