---
project: owenos
date: 2026-12-03
title: "Version 3: seven plain scheduled tasks, every prompt versioned"
summary: "Fifteen scheduled agents became seven, and each now runs from a saved prompt version, so a change to how it works can be reviewed and rolled back."
kind: ship
status: shipped
---

Fifteen scheduled agents had grown up around OwenOS, each doing a slice of the daily busywork. Too many to keep in my head, and when one misbehaved I couldn't tell what had changed.

Version 3 cuts them to seven plain tasks. Each runs from a **prompt saved as a version**. Changing how an agent works now means writing a new version, which I can read before it runs and roll back after. It is the same line I build every agent on: instructions you can review, then a run, then a person's yes.
