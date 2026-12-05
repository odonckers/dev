---
project: remembrancer
date: 2026-12-04
status: building
title: "Security review caught an agent hiding memories it didn't own"
links:
  - label: "PR 1"
    href: "https://github.com/odonckers/remembrancer/pull/1"
---

An agent could mark someone else's shared memory as replaced and so hide it from everyone. Now only the owner can replace a memory. The same review tightened rate limits, billing webhooks and input parsing, and 32 tests pass.
