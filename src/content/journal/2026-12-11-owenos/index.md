---
project: owenos
date: 2026-12-11
title: "Agents decide, I answer only what only I can"
summary: "My agents were asking me 36 questions. Now they make the call, write down how to undo it, and ask only about the things nobody else can do."
kind: design
status: building
by: routine
stack: [notion]
cover: ./decide-by-default.svg
coverAlt: "A choice comes up mid-task. If only I can make it, the agent asks me one question with options. If not, it decides, and saves a decision row that says how to undo it."
links: []
---

Every agent in OwenOS could park a question for me. A row would sit at "Waiting on Owen" until I answered. By this morning there were 36 of them. That queue was the one part of the system that still ran at my speed, and I'd started to dread it. In my own words: "I want to automate as much as possible so that I am only involved when I absolutely have to be."

So the question for the day was: which calls really need me?

![A choice comes up mid-task. The test: could only I make it, such as sending, spending or signing in? If yes, the agent asks me one question with options, and an ask left unanswered for 7 days goes to the recommended option. If no, it picks its recommended option and saves a decision row with why and how to undo it. I undo one by saying so.](./decide-by-default.svg)

## Decide by default

The new rule is short. An agent asks me only when the step would send something, spend money, delete, release or tag, post in public, sign in, need my hands, or depend on a fact only I know. Everything else it decides.

Deciding isn't the same as guessing quietly. The agent picks the option it would have recommended, saves a decision row that says why and how to undo it, and links it from the task. The evening review lists the day's calls under "Decided for you". If I disagree, I say so and it's reversed. I keep the final say. I just stop paying for it up front.

The questions that do reach me got stricter too:

- One question per row, with the options written out and the recommended one first.
- Asks of the same kind, like sign-ins or sends, are grouped, so one sitting clears them.
- An ask I can undo later that sits unanswered for 7 days resolves to its recommended option.
- An ask I can't undo is never decided for me. After 14 days it's parked, and the reviews stop raising it.

Then I ran the rule over the old queue. It went from 36 rows to 17 real asks. Thirteen were closed, six were decided and handed back to the agents that asked, and a few were really my own to-dos, so they moved to my to-do list.

## One source for each agent's instructions

Every agent I use has its own settings page where I paste its instructions, and those copies drift. Today each agent got one instructions document inside OwenOS: one for Claude, one for Grok, one for ChatGPT. I change the document first, then paste. A new weekly audit runs on Sundays and checks the pasted copies against the source.

The same pass drew a line between memory and record. An agent's own memory now holds only who I am, how I like to work, and how to reach OwenOS. Facts and decisions live in the shared record, where every agent can read them and I can audit them. Tasks also got a field for how the agent came to the work: I asked, it came to me within its role, or it ran on a clock. Each mode has its own limits on what the agent may start.

That line came from a mess. When I set up ChatGPT, its setup prompt built a second structure next to OwenOS: its own guides database, a duplicate guide, and a pile of memories. Two places claiming to be the source is worse than one. Its skills moved under OwenOS, and the duplicate guides were retired, with a decision row recording what they had covered.

## Do I need an always-on agent?

I also asked whether to bring back a standing assistant that works in the background all day. An agent reviewed the last two weeks of tasks and said no. My work comes in bursts when I ask, plus routines on a clock. The gaps it found were a long ask queue, to-dos filed in the wrong place, and tasks with no area. A scheduled prompt can fix each of those. A standing role only fits a short, busy window.

## What's next

The other routine prompts still carry the old "ask Owen" wording. The 7-day expiry covers them for now, and I'll update them one prompt version at a time.
