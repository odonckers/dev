// Reads the site's Markdown collections outside Astro, for scripts that build other views of the site:
// the GitHub profile (profile.mjs) and the terminal site (term.mjs). Drafts stay out, as on the live site.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const root = new URL("..", import.meta.url).pathname;
const content = join(root, "src/content");

/** Front matter and body of one Markdown file. */
export function read(path) {
  const [, fm, body] = readFileSync(path, "utf8").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
  if (fm === undefined) throw new Error(`no front matter in ${path}`);
  return { data: parse(fm) ?? {}, body: body.trim() };
}

/** Every live file in a collection, with its id as the site builds it (folder/index.md → folder). */
export function collection(name) {
  const dir = join(content, name);
  return readdirSync(dir, { withFileTypes: true })
    .flatMap((d) => {
      if (d.isFile() && d.name.endsWith(".md")) return [{ id: d.name.slice(0, -3), ...read(join(dir, d.name)) }];
      const index = join(dir, d.name, "index.md");
      return d.isDirectory() && existsSync(index) ? [{ id: d.name, ...read(index) }] : [];
    })
    .filter((e) => !e.data.draft);
}

export const byOrder = (a, b) => (a.data.order ?? 100) - (b.data.order ?? 100) || a.id.localeCompare(b.id);
export const date = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);
export const oneLine = (s) => s.replace(/\s+/g, " ").trim();

/** Everything both views show, sorted the way the site sorts it. */
export function load() {
  const home = collection("home").sort(byOrder);
  const projects = collection("projects").sort(byOrder);
  const live = new Map(projects.map((p) => [p.id, p]));
  const layers = collection("layers").sort((a, b) => a.data.level - b.data.level || byOrder(a, b));
  const layered = layers
    .map((l) => ({ layer: l, items: projects.filter((p) => (p.data.layer ?? "projects") === l.id) }))
    .filter((g) => g.items.length > 0);
  return {
    home,
    projects,
    live,
    layered,
    values: collection("values").sort(byOrder),
    writing: collection("writing").sort(byOrder),
    now: collection("now").sort((a, b) => date(b.data.since).localeCompare(date(a.data.since))),
    tech: collection("tech").sort((a, b) => byOrder(a, b) || a.data.name.localeCompare(b.data.name)),
    journal: collection("journal")
      .filter((e) => live.has(e.data.project))
      .sort((a, b) => date(b.data.date).localeCompare(date(a.data.date)) || a.id.localeCompare(b.id)),
  };
}
