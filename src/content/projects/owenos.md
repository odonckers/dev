---
name: OwenOS
tagline: The operating system I run my own agents on. One shared context every agent reads and writes, so any of them can pick up where another left off.
status: Running
stack: [Notion, Claude Code, Scheduled agents]
layer: foundation
order: 3
source: closed
---

I work with several AI agents a day. OwenOS gives them one place to read what they need and write back what they did.

Every piece of agent work gets a task with my exact words of approval, a link to the session, and a result. Scheduled agents run on their own and log each run. Each one runs from a versioned prompt and is graded against test cases. Anything that leaves, such as a message or a deploy, waits for my yes.

It is a working version of the software factory I write about, run on my own life first. Its shared memory is what led to Remembrancer.
