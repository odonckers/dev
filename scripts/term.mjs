#!/usr/bin/env node
// Build the terminal site's pages (`ssh term.odonckers.dev`) from the site's own Markdown.
//
//   node scripts/term.mjs        writes term/build/content.ts
//
// Each web page becomes one Markdown page here, with the same sections in the same order, so the two
// never say different things. term/app.ts compiles this file in. Edit the site's Markdown, not the output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { load, date, oneLine, root } from "./content.mjs";

const SITE = "https://odonckers.dev";
const all = load();
const home = all.home;
const pages = {};

/** Web paths to the `:e` name that opens the same page here. */
function target(path) {
  const [, area, slug] = path.match(/^\/(\w+)\/?([\w-]*)\/?$/) ?? [];
  if (!area) return path === "/" ? "home" : null;
  return slug || area;
}

/** Site Markdown, made fit for a terminal: links say where they go, pictures say what they show. */
function clean(md) {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, (_, alt) => `*[Picture: ${oneLine(alt)} Open it on the web.]*`)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => {
      if (href.startsWith("#")) return text;
      if (href.startsWith("/")) {
        const t = target(href);
        return t ? `${text} (:e ${t})` : `[${text}](${SITE}${href})`;
      }
      if (href.startsWith("./") || !href.includes(":")) return text;
      return `[${text}](${href})`;
    })
    .replace(/<\/?(?:br|div|span|figure|figcaption|p|img|details|summary|kbd|sup|sub|em|strong)\b[^>]*>/g, "")
    .replace(/```mermaid\n/g, "```text\n");
}

const projectName = (id) => all.live.get(id)?.data.name ?? id;
const writeUpLine = (e) => `- **${e.data.title}** · ${date(e.data.date)} · ${projectName(e.data.project)} · \`:e ${e.id}\`\n\n  ${oneLine(e.data.summary)}\n`;
const projectLine = (p) => `- **${p.data.name}** · ${p.data.status} · \`:e ${p.id}\`\n\n  ${oneLine(p.data.tagline)}\n`;
const postLine = (p) => `- **${p.data.title}** · \`:e ${p.id}\`\n\n  ${oneLine(p.data.summary)}\n`;
const techLine = (t) => `- **${t.data.name}** · ${t.data.kind} · \`:e ${t.id}\``;
const nowLine = (n) => `- **${n.data.title}**${n.data.by ? ` by ${n.data.by}` : ""} · ${n.data.kind}${n.data.done ? `, finished ${date(n.data.done)}` : ""}`;

function layers() {
  return all.layered.flatMap(({ layer, items }) => [`### ${layer.data.title}`, "", clean(layer.body), "", ...items.map(projectLine), ""]);
}

function add(id, title, file, md) {
  pages[id] = { title, file, md: md.replace(/\n{3,}/g, "\n\n").trim() + "\n" };
}

// ---------- home: every section of src/content/home/, as on the web ----------
const current = all.now.filter((n) => !n.data.done);
const keys = [
  ["j / k", "down or up a line"],
  ["Ctrl-d / Ctrl-u", "half a page down or up"],
  ["{ / }", "previous or next heading"],
  ["gg / G", "top or bottom"],
  ["Tab / Shift-Tab", "next or previous page in the header"],
  [":", "open the command line"],
  [":e journal", "what I worked on each day, and why"],
  [":e now", "what I’m building and reading right now"],
  [":e redline", "open a project or post by name, Tab completes"],
  ["Ctrl-o", "back to the page before"],
  ["?", "this list"],
  [":q", "leave"],
];
const sections = home.map((s) => {
  const { title, shows, items = [] } = s.data;
  const body = s.body ? clean(s.body) : "";
  if (shows === "hero") return [`# ${title.replace(/\n/g, " ")}`, "", body, "", "Press `j` to move down and `:` for commands. `?` lists the keys."].join("\n");
  const out = [`## ${title}`, "", body, ""];
  if (shows === "points") out.push(...items.flatMap((i) => [`### ${i.title}`, "", i.text, ""]));
  if (shows === "steps") out.push(...items.map((i, n) => `${n + 1}. **${i.title}**${i.gate ? " (needs a person)" : ""} ${i.text}`), "");
  if (shows === "journal") out.push(...all.journal.slice(0, 3).map(writeUpLine), "", "All of it: `:e journal`");
  if (shows === "now") out.push(...current.map(nowLine), "", "More: `:e now`");
  if (shows === "values") out.push(...all.values.flatMap((v) => [`### ${v.data.title}`, "", clean(v.body), ""]));
  if (shows === "writing") out.push(...all.writing.map(postLine));
  if (shows === "projects") out.push(...layers());
  if (shows === "tech") out.push(all.tech.map((t) => `${t.data.name} (\`:e ${t.id}\`)`).join(" · "));
  if (shows === "keys") out.push("| Key | Does |", "| --- | --- |", ...keys.map(([k, d]) => `| \`${k}\` | ${d} |`));
  return out.join("\n");
});
const quit = [
  "---",
  "",
  "`:q`",
  "",
  "Close the laptop. Call someone you like. Then, if you have work for an agent, write to me.",
  "",
  "- [github.com/odonckers](https://github.com/odonckers)",
  "- [x.com/thedonckerino](https://x.com/thedonckerino)",
  `- [odonckers.dev](${SITE}), the same site in a browser`,
].join("\n");
add("home", "Owen Donckers", "README.md", [...sections, quit].join("\n\n"));
add("help", "Keys", "keys.md", ["# Keys", "", "| Key | Does |", "| --- | --- |", ...keys.map(([k, d]) => `| \`${k}\` | ${d} |`)].join("\n"));
add("values", "Values", "values.md", ["# Values", "", ...all.values.flatMap((v) => [`## ${v.data.title}`, "", clean(v.body), ""])].join("\n"));

// ---------- areas: the header's links ----------
add("journal", "Journal", "journal/", ["# Journal", "", "What I worked on each day, and why. Newest first.", "", ...all.journal.map(writeUpLine)].join("\n"));
add("now", "Now", "now.md", [
  "# Now",
  "",
  "## Building",
  "",
  ...all.journal.filter((e, i, list) => list.findIndex((x) => x.data.project === e.data.project) === i).slice(0, 6).map((e) => `- **${projectName(e.data.project)}** · last worked on ${date(e.data.date)} · \`:e ${e.data.project}\`\n\n  ${oneLine(e.data.title)}\n`),
  "",
  "## Reading, studying, curious",
  "",
  ...current.map(nowLine),
  "",
  ...(all.now.some((n) => n.data.done) ? ["## Finished", "", ...all.now.filter((n) => n.data.done).map(nowLine)] : []),
].join("\n"));
add("writing", "Writing", "writing/", ["# Writing", "", ...all.writing.map(postLine)].join("\n"));
add("projects", "Projects", "projects/", ["# Projects", "", ...layers()].join("\n"));
add("stack", "Stack", "stack/", ["# Stack", "", "What I build with. Each one says how I use it.", "", ...all.tech.map(techLine)].join("\n"));

// ---------- one page per entry ----------
const uses = (items, id) => items.filter((e) => (e.data.stack ?? []).includes(id));
for (const p of all.projects) {
  const source = p.data.source === "closed" ? ["Private source. Written about in the open, never linked."] : [];
  const links = (p.data.links ?? []).map((l) => `- [${l.label}](${l.href})`);
  const entries = all.journal.filter((e) => e.data.project === p.id);
  add(p.id, p.data.name, `projects/${p.id}.md`, [
    `# ${p.data.name}`,
    "",
    `**${p.data.status}.** ${oneLine(p.data.tagline)}`,
    "",
    ...(p.data.stack?.length ? [`Stack: ${p.data.stack.map((s) => `\`:e ${s}\``).join(" · ")}`, ""] : []),
    clean(p.body),
    "",
    ...source,
    ...(links.length ? ["## Links", "", ...links, ""] : []),
    ...(entries.length ? ["## Journal", "", ...entries.map(writeUpLine)] : []),
  ].join("\n"));
}
for (const e of all.journal) {
  add(e.id, e.data.title, `journal/${e.id}.md`, [
    `# ${e.data.title}`,
    "",
    `${date(e.data.date)} · ${projectName(e.data.project)} (\`:e ${e.data.project}\`) · ${e.data.kind} · ${e.data.status}`,
    "",
    `*${oneLine(e.data.summary)}*`,
    "",
    clean(e.body),
    ...((e.data.links ?? []).length ? ["", "## Links", "", ...e.data.links.map((l) => `- [${l.label}](${l.href})`)] : []),
  ].join("\n"));
}
for (const w of all.writing) {
  add(w.id, w.data.title, `writing/${w.id}.md`, [
    `# ${w.data.title}`,
    "",
    `*${oneLine(w.data.summary)}*`,
    "",
    clean(w.body),
    ...(w.data.lesson ? ["", "---", "", `**${w.data.lesson}**`] : []),
  ].join("\n"));
}
for (const t of all.tech) {
  const used = [...uses(all.projects, t.id).map(projectLine), ...uses(all.journal, t.id).map(writeUpLine), ...uses(all.writing, t.id).map(postLine)];
  add(t.id, t.data.name, `stack/${t.id}.md`, [
    `# ${t.data.name}`,
    "",
    `${t.data.kind} · [${t.data.href.replace(/^https?:\/\//, "")}](${t.data.href})`,
    "",
    clean(t.body),
    ...(used.length ? ["", "## Where I use it", "", ...used] : []),
  ].join("\n"));
}

// The header's links, in the web's order.
const nav = ["journal", "now", "writing", "projects", "stack"];
const out = [
  "// Built by scripts/term.mjs from src/content. Do not edit: change the Markdown and rebuild.",
  "",
  "export interface Page {",
  "  title: string",
  "  file: string",
  "  md: string",
  "}",
  "",
  `export const built = ${JSON.stringify(new Date().toISOString().slice(0, 10))}`,
  `export const nav: string[] = ${JSON.stringify(nav)}`,
  `export const pages: Record<string, Page> = ${JSON.stringify(pages, null, 1)}`,
  "",
].join("\n");
mkdirSync(join(root, "term/build"), { recursive: true });
writeFileSync(join(root, "term/build/content.ts"), out);
console.log(`term/build/content.ts: ${Object.keys(pages).length} pages`);
