#!/usr/bin/env node
// Print Owen's GitHub profile README (github.com/odonckers) from the site's own Markdown.
//
//   npm run profile > ../odonckers/README.md
//
// The profile is a snippet of the site, so it says nothing the site doesn't: the X cover (social/x-cover), a hello and the intro, the values,
// the products and the latest journal write-ups. Drafts stay out. odonckers/odonckers runs this on a
// schedule and commits the result, so edit the Markdown here, never the profile README.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

const root = new URL("..", import.meta.url).pathname;
const content = join(root, "src/content");
const SITE = "https://odonckers.dev";
const LATEST = 5;

/** Front matter and body of one Markdown file. */
function read(path) {
  const [, fm, body] = readFileSync(path, "utf8").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
  if (fm === undefined) throw new Error(`profile: no front matter in ${path}`);
  return { data: parse(fm) ?? {}, body: body.trim() };
}

/** Every live file in a collection, with its id as the site builds it (folder/index.md → folder). */
function collection(name) {
  const dir = join(content, name);
  return readdirSync(dir, { withFileTypes: true })
    .flatMap((d) => {
      if (d.isFile() && d.name.endsWith(".md")) return [{ id: d.name.slice(0, -3), ...read(join(dir, d.name)) }];
      const index = join(dir, d.name, "index.md");
      return d.isDirectory() && existsSync(index) ? [{ id: d.name, ...read(index) }] : [];
    })
    .filter((e) => !e.data.draft);
}

const byOrder = (a, b) => (a.data.order ?? 100) - (b.data.order ?? 100) || a.id.localeCompare(b.id);
const date = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);
const oneLine = (s) => s.replace(/\s+/g, " ").trim();

const home = Object.fromEntries(collection("home").map((s) => [s.id, s]));
const products = collection("products").sort(byOrder);
const live = new Map(products.map((p) => [p.id, p]));
const values = collection("values").sort(byOrder);
// Products by layer, the ground first. A product that names no layer is one of the products.
const layers = collection("layers").sort((a, b) => a.data.level - b.data.level || byOrder(a, b));
// Products at an employer show with the work history on the site, not in the layers, so they stay out here too.
// Work projects stay off the profile as well.
const employers = new Set(collection("orgs").filter((o) => o.data.relation === "employer").map((o) => o.id));
const layered = layers
  .map((l) => ({
    layer: l,
    items: products.filter((p) => !employers.has(p.data.org) && (p.data.layer ?? "projects") === l.id),
  }))
  .filter((g) => g.items.length > 0);
const tech = collection("tech").sort((a, b) => a.data.name.localeCompare(b.data.name));
const journal = collection("journal")
  .filter((e) => live.has(e.data.product))
  .sort((a, b) => date(b.data.date).localeCompare(date(a.data.date)) || a.id.localeCompare(b.id))
  .slice(0, LATEST);

const product = (p) => {
  const source = p.data.source !== "closed" && p.data.links?.find((l) => l.label === "Source");
  const more = source ? ` [Source](${source.href})` : "";
  return `- **[${p.data.name}](${SITE}/products/${p.id}/)** · ${p.data.status}. ${oneLine(p.data.tagline)}${more}`;
};

const out = [
  "<!-- Built from odonckers/dev (src/content) by scripts/profile.mjs. Edit the site's Markdown, not this file. -->",
  "",
  `![Computers took too much of our day. I want them to give it back.](${SITE}/social/x-cover.png)`,
  "",
  "# Hi, I'm Owen",
  "",
  oneLine(home.hero.body),
  "",
  // The home page no longer has journal or projects sections, so these two headings live here.
  "## What I’m working on",
  "",
  ...journal.map((e) => `- ${date(e.data.date)} · [${e.data.title}](${SITE}/journal/${e.id}/) (${live.get(e.data.product).data.name})`),
  "",
  `[Read the journal](${SITE}/journal/)`,
  "",
  "## What I build, and what it stands on",
  "",
  ...layered.flatMap(({ layer, items }) => [`**${layer.data.title}** · ${oneLine(layer.body)}`, "", ...items.map(product), ""]),
  `## ${home.stack.data.title}`,
  "",
  tech.map((t) => `[${t.data.name}](${SITE}/stack/${t.id}/)`).join(" · "),
  "",
  `## ${home.values.data.title}`,
  "",
  ...values.map((v) => `- **${v.data.title}** ${oneLine(v.body)}`),
  "",
  `More, and my articles, at [odonckers.dev](${SITE}).`,
  "",
];

process.stdout.write(out.join("\n"));
