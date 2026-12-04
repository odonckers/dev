#!/usr/bin/env node
// Write one valid log or now entry. CONTRIBUTING.md is the spec this follows.
//
//   npm run entry -- log --project redline --status shipped --title "Saved searches" [--date 2026-12-04] [--link "PR 12=https://..."] [--body "..."]
//   npm run entry -- now --kind reading --title "A Pattern Language" [--by "Christopher Alexander"] [--href https://...] [--since 2026-12-01] [--done 2026-12-20]
//
// Prints the path it wrote. Empty values count as missing, so a workflow can pass every input.
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const root = new URL("..", import.meta.url).pathname;
const STATUS = ["building", "shipped", "paused", "done"];
const KIND = ["reading", "studying", "curious"];

const { positionals, values: raw } = parseArgs({
  allowPositionals: true,
  options: Object.fromEntries(
    ["project", "status", "title", "date", "body", "kind", "by", "href", "since", "done"].map((k) => [k, { type: "string" }])
      .concat([["link", { type: "string", multiple: true }]]),
  ),
});
const opt = Object.fromEntries(Object.entries(raw).filter(([, v]) => (Array.isArray(v) ? v.length : v?.trim())));
const type = positionals[0];

const fail = (msg) => { console.error(`entry: ${msg}`); process.exit(1); };
// Today in Owen's time zone, so an evening entry isn't dated tomorrow.
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
const isDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
const isUrl = (s) => { try { return ["http:", "https:"].includes(new URL(s).protocol); } catch { return false; } };
const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 48).replace(/-$/, "");
const q = (s) => JSON.stringify(s.trim()); // a JSON string is a valid YAML string

function write(dir, name, lines, body) {
  let file = join(root, "src/content", dir, `${name}.md`);
  for (let n = 2; existsSync(file); n++) file = join(root, "src/content", dir, `${name}-${n}.md`);
  writeFileSync(file, `---\n${lines.join("\n")}\n---\n${body?.trim() ? `\n${body.trim()}\n` : ""}`);
  console.log(file.slice(root.length));
}

if (type === "log") {
  const projects = readdirSync(join(root, "src/content/projects")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
  const { project, status, title, date = today, body, link = [] } = opt;
  if (!projects.includes(project)) fail(`--project must be one of: ${projects.join(", ")}`);
  if (!STATUS.includes(status)) fail(`--status must be one of: ${STATUS.join(", ")}`);
  if (!title || title.length > 100) fail("--title is required, 100 characters or fewer");
  if (!isDate(date)) fail("--date must be YYYY-MM-DD");
  const links = link.map((l) => {
    const i = l.indexOf("=");
    const [label, href] = [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    if (i < 1 || !isUrl(href)) fail(`--link must be "label=https://...", got ${l}`);
    return `  - label: ${q(label)}\n    href: ${q(href)}`;
  });
  write("log", `${date}-${project}-${slug(title)}`, [
    `project: ${project}`, `date: ${date}`, `status: ${status}`, `title: ${q(title)}`,
    ...(links.length ? ["links:", ...links] : []),
  ], body);
} else if (type === "now") {
  const { kind, title, by, href, since = today, done, body } = opt;
  if (!KIND.includes(kind)) fail(`--kind must be one of: ${KIND.join(", ")}`);
  if (!title || title.length > 100) fail("--title is required, 100 characters or fewer");
  if (href && !isUrl(href)) fail("--href must be an http(s) URL");
  if (!isDate(since) || (done && !isDate(done))) fail("--since and --done must be YYYY-MM-DD");
  write("now", slug(title), [
    `kind: ${kind}`, `title: ${q(title)}`, ...(by ? [`by: ${q(by)}`] : []), ...(href ? [`href: ${q(href)}`] : []),
    `since: ${since}`, ...(done ? [`done: ${done}`] : []),
  ], body);
} else {
  fail('first argument must be "log" or "now". See CONTRIBUTING.md.');
}
