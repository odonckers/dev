---
project: worldpane
date: 2026-12-03
title: "First local version, with spaces and a whiteboard"
summary: "A core engine that wraps Claude Code and Codex, a desktop app that draws factories on a canvas, and jobs that carry the context a person needs to approve them."
kind: build
status: building
---

Worldpane is where I want to design agent factories and watch them work, with one gate where a person approves anything that leaves. This was the day it first ran on my machine.

## The core

The core holds the factory model, a file store, an engine that wraps Claude Code and Codex, and a command-line tool. The desktop app, built on GPUI, draws factories on a canvas.

```mermaid
flowchart TB
  subgraph Core
    M[Factory model] --- S[File store]
    E[Engine: Claude Code, Codex] --- M
    CLI[Command line] --> E
  end
  App[Desktop app on GPUI] --> Core
```

## Spaces and context

Later the same day, factories got **spaces**: you place them freely and keep notes beside them, like a whiteboard. And each job now carries the material a person needs to approve it. An approval gate is only as good as what it shows you, so the context behind each decision travels with the job.
