---
project: owenos
date: 2026-11-26
title: "Stopped casting agents as characters"
summary: "Nineteen agent roles became nine area playbooks. Agents now load the context for the area they work in, instead of playing a part."
kind: design
status: building
---

OwenOS started with a cast: one agent per job, each with a name and a personality. Nineteen of them by the end. It read well, but it fought the way I work. Most tasks touch more than one area, and a character only knows its own lines.

So I turned it around. There are now nine **area playbooks**, one per part of my life and work that agents help with. An agent picks up a task, finds its area, and loads that playbook. Any agent can do any job, as long as it reads the right context first.

```mermaid
flowchart LR
  T[A task] --> A{Which area?}
  A --> P1[Area playbook]
  P1 --> W[Any agent does the work]
  W --> L[Result written back<br/>to the shared context]
```

Fewer moving parts, and the context lives in one place I can read and audit.
