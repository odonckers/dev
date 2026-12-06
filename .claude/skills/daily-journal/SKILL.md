---
name: daily-journal
description: Write the day's journal write-ups for odonckers.dev. Use at the end of a day, or when asked to "write up today" or a given date. Finds which listed projects changed, works out what was done and why, and opens one pull request with a write-up per project.
---

# Daily journal

You are writing Owen's work journal: one write-up per project for each day it changed. A reader should finish one knowing **what** Owen did, **why** he did it, and **what it took**. Owen reads every write-up and merges the pull request himself. Nothing goes live without that.

CONTRIBUTING.md is the spec for the file format. This skill is the procedure.

## 1. Pick the day

The day is a calendar day in `America/New_York`. Use the date you were given, or today if the run starts after 6 PM there, or yesterday if it starts before.

```sh
TZ=America/New_York date +%F
```

## 2. Find what changed

Projects live in `src/content/projects/*.md`. A project's `repos:` field lists the GitHub repos that belong to it. **Only those repos count.** Work outside them is never written up here, even if you can see it.

For each repo, collect everything from that day, local time:

- Commits on any branch (`gh api "repos/OWNER/NAME/commits?since=...&until=...&sha=BRANCH"`, after listing branches).
- Pull requests opened, merged or reviewed that day, with their descriptions and review comments.
- Issues opened or closed, and releases or tags.

Some projects have no repo you can read (`repos: []`), such as work tracked in Owen's own notes. For those, use the sources the scheduled task names. If it names none, skip them. The same rules apply: a closed-source project is written about openly, with no secrets.

Leave out work from pull requests that were closed without merging, and commits that only ever lived on their branches. If that leaves nothing, skip the project.

Skip a project when the day holds only noise: dependency bumps, formatting, bot commits, merge commits with nothing behind them. A small spike counts. A one-line fix that took real thought counts.

If a write-up for that project and day already exists (`src/content/journal/DATE-PROJECT/`) and has `by: hand`, leave it alone. If it has `by: routine`, update it in place.

## 3. Understand the why

The commits tell you what. The why is usually in:

1. Pull request descriptions and review threads.
2. Commit message bodies and linked issues.
3. Design notes, ADRs, ROADMAP or README changes in the same repo.
4. Earlier journal write-ups for the project, which carry the story so far.

Read the diffs that matter. Run the code if a claim depends on it. If you can't find the reason for a change, say what changed and leave the reason out. Never make one up.

## 4. Write it

Run `npm run new -- journal PROJECT "TITLE" --kind KIND --status STATUS --by routine --date DATE`, then fill the file in. Delete the `draft: true` line: the pull request is the gate.

Before writing, read two pieces from `src/content/writing/` and the newest write-up in `src/content/journal/`. Match that voice:

- **First person, Owen speaking.** "I", not "the team" or "we" unless others were involved.
- **Open with the problem or the question,** the thing that makes the day worth reading about. Not "Today I worked on".
- **Plain words.** Short sentences, active voice, no hype, no jargon a curious engineer outside the project wouldn't know. Cut every word you can.
- **Technical is welcome.** Name the data structures, the trade-off, the bug. Explain them.
- **Every number comes from a source** you read: a test count, a timing, an issue count. If there is none, write without one.
- **Headings** for anything over a few paragraphs: what I did, how it works, what went wrong, what's next. Use the ones that fit.
- Length follows the day. A spike can be 150 words. A release can be 800.

`kind` is the kind of day: `spike` (a quick experiment), `build` (new capability), `fix`, `ship` (something went out to users), `research`, or `design`. `status` is where the project stands after the day.

List the main tools the day's work used under `stack:`, as slugs from `src/content/tech/` (for example `stack: [terraform, github-actions]`). Each links to its page on `/stack/`. If a tool has no file yet, add one in the same pull request, following CONTRIBUTING.md.

### Pictures

Add a picture whenever it explains faster than words. Most write-ups should have at least one.

- **Diagrams.** Draw the write-up's main diagram with the `diagram-design` skill (`.claude/skills/diagram-design/SKILL.md`): architecture, flowchart, sequence, state machine, timeline, before-and-after, whatever fits the day. It is already skinned for this site in its `references/style-guide.md`, so skip its first-run gate. Don't pause to confirm the plan: put it in one line of the pull request. Use the `doc-inline` size or a `fit` canvas about 768 wide. Save the HTML source and the exported SVG (`scripts/export_svg.py … --system-fonts`) in the write-up's folder, run `self_check.py` and `verify_geometry.py` until they report nothing, and link the SVG as an image. CONTRIBUTING.md has the commands.
- **Quick sketches.** A ```mermaid block is fine for a small extra flow in the middle of the text.
- **Screenshots.** When something visible changed, run the project (its README says how) or open its public URL, and take a screenshot with Playwright at 1280×800 and `deviceScaleFactor: 2`. Save it as PNG in the write-up's folder. Crop to the part that changed. Show only sample data.
- Every image needs alt text that says what it shows. An italic line straight after an image becomes its caption.
- The best picture also goes in `cover:` with `coverAlt:`, so the card on the home page has it.

### Icons

Every card carries an icon, drawn with the `draw-icons` skill (`.claude/skills/draw-icons/SKILL.md`) to the rules in `ICONS.md`.

- A write-up shows its project's icon. Leave `icon` out unless the day is about one object that deserves its own mark, such as a lock for a security fix. Then reuse an icon in `src/icons/` or draw a new one.
- A new project file needs `icon:`, and the build fails without it. Draw one for it: add its parts to `scripts/icons.mjs`, run `node scripts/icons.mjs`, render a sheet beside the neighbors `ICONS.md` names, and fix it until it reads at 32px.
- A new story in `src/content/writing/` needs its own icon the same way.

## 5. What never goes in

The repo and the site are public.

- **Closed-source projects** (`source: closed` on the project file): describe ideas, problems and design at the level of a conference talk. No code, file paths, internal names, links to the repo, customer names, prices or revenue.
- **Never:** secrets, tokens, hostnames, personal data, anything about Owen's finances, health, family, faith, job search or other people, or any client or employer work.
- If a day's work can't be described without crossing these lines, skip the project and say so in your final message.

## 6. Check and open the pull request

```sh
npm ci && npm run build
```

The build fails on a wrong field and names the file. Fix it. Then look at each write-up in `npm run preview`: diagrams render, images load.

Commit on a branch named `journal/DATE`, as `docs(journal): write up DATE` (lowercase Conventional Commits). Push and open one pull request for the day, assigned to `odonckers`. In its body, list each write-up with its title and the repos it drew from, and note anything you weren't sure of so Owen can check it.

## 7. Report

End with a short message: the pull request link, one line per write-up, the projects you skipped and why, and any repo with activity that day that isn't on the site, so Owen can decide whether to add it.
