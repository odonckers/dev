#!/usr/bin/env node
// Start a new journal write-up or now item with every required field filled in. CONTRIBUTING.md is the spec.
//
//   npm run new -- journal <project> "<title>" [--kind build] [--status building] [--date 2026-12-05] [--by routine]
//   npm run new -- now <reading|studying|curious> "<title>" [--by "Author"] [--href https://...]
//
// A write-up is a folder, src/content/journal/<date>-<project>/index.md, so its pictures sit beside it.
// Prints the path it wrote. It never overwrites: a second write-up for the same day gets "-2".
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const root = new URL("..", import.meta.url).pathname;
const KINDS = ["spike", "build", "fix", "ship", "research", "design"];
const STATUS = ["building", "shipped", "paused", "done"];
const NOW = ["reading", "studying", "curious"];

const { positionals, values: opt } = parseArgs({
  allowPositionals: true,
  options: Object.fromEntries(["kind", "status", "date", "by", "href"].map((k) => [k, { type: "string" }])),
});
const [type, a, title] = positionals;
const fail = (msg) => { console.error(`new: ${msg}`); process.exit(1); };
// Today in Owen's time zone, so an evening write-up isn't dated tomorrow.
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
const date = opt.date ?? today;
const q = (s) => JSON.stringify(s.trim()); // a JSON string is a valid YAML string
const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 48).replace(/-$/, "");
const free = (path) => { let p = path; for (let n = 2; existsSync(p); n++) p = path.replace(/(\.md)?$/, `-${n}$1`); return p; };
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail(`--date must be YYYY-MM-DD, got "${date}"`);

if (type === "journal") {
  const projects = readdirSync(join(root, "src/content/projects")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
  if (!projects.includes(a)) fail(`project must be one of: ${projects.join(", ")}. Add src/content/projects/${a ?? "<name>"}.md first.`);
  if (!title) fail('give a title: npm run new -- journal <project> "<title>"');
  const kind = opt.kind ?? "build";
  const status = opt.status ?? "building";
  if (!KINDS.includes(kind)) fail(`--kind must be one of: ${KINDS.join(", ")}`);
  if (!STATUS.includes(status)) fail(`--status must be one of: ${STATUS.join(", ")}`);
  const by = opt.by ?? "hand";
  const dir = free(join(root, "src/content/journal", `${date}-${a}`));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.md"), `---
project: ${a}
date: ${date}
title: ${q(title)}
summary: "TODO: one or two sentences that make someone want to read on."
kind: ${kind}            # ${KINDS.join(" | ")}
status: ${status}        # ${STATUS.join(" | ")}, where the project stands after today
by: ${by}               # hand | routine
# icon: terminal         # optional: a file in src/icons/; left out, the card shows the project's icon
# cover: ./cover.png     # a picture in this folder, shown on cards and at the top
# coverAlt: "What the picture shows"
links: []
draft: true             # delete this line when it's ready to go live
---

Open with the problem or the question, not the task. Why did today's work matter?

## What I did

The change, in plain words. Link the PR if the repo is public.

## How it works

A diagram helps when there's a flow or a set of parts:

\`\`\`mermaid
flowchart LR
  A[Before] --> B[What changed] --> C[After]
\`\`\`

A screenshot helps when something looks different. Put the file in this folder:

<!-- ![What the picture shows, for someone who can't see it](./screenshot.png) -->
<!-- *An optional caption, in italics on the line right after the picture.* -->

## What's next

One or two lines.
`);
  console.log(join(dir, "index.md").slice(root.length));
} else if (type === "now") {
  if (!NOW.includes(a)) fail(`kind must be one of: ${NOW.join(", ")}`);
  if (!title) fail('give a title: npm run new -- now reading "<title>"');
  const file = free(join(root, "src/content/now", `${slug(title)}.md`));
  const lines = [`kind: ${a}`, `title: ${q(title)}`, opt.by && `by: ${q(opt.by)}`, opt.href && `href: ${q(opt.href)}`, `since: ${date}`].filter(Boolean);
  writeFileSync(file, `---\n${lines.join("\n")}\n---\n\nOne line on why it's worth the time.\n`);
  console.log(file.slice(root.length));
} else {
  fail('start with "journal" or "now". See CONTRIBUTING.md.');
}
