#!/usr/bin/env node
// Print Owen's GitHub profile README (github.com/odonckers) from the site's own Markdown.
//
//   npm run profile > ../odonckers/README.md
//
// The profile is a snippet of the site, so it says nothing the site doesn't: the hero, the values,
// the projects and the latest journal write-ups. Drafts stay out. odonckers/odonckers runs this on a
// schedule and commits the result, so edit the Markdown here, never the profile README.
import { load, date, oneLine } from "./content.mjs";

const SITE = "https://odonckers.dev";
const LATEST = 5;

const all = load();
const home = Object.fromEntries(all.home.map((s) => [s.id, s]));
const { live, values, layered } = all;
const tech = [...all.tech].sort((a, b) => a.data.name.localeCompare(b.data.name));
const journal = all.journal.slice(0, LATEST);

const project = (p) => {
  const source = p.data.source !== "closed" && p.data.links?.find((l) => l.label === "Source");
  const more = source ? ` [Source](${source.href})` : "";
  return `- **[${p.data.name}](${SITE}/projects/${p.id}/)** · ${p.data.status}. ${oneLine(p.data.tagline)}${more}`;
};

const out = [
  "<!-- Built from odonckers/dev (src/content) by scripts/profile.mjs. Edit the site's Markdown, not this file. -->",
  "",
  "# Hi, I'm Owen",
  "",
  `**${oneLine(home.hero.data.title)}**`,
  "",
  oneLine(home.hero.body),
  "",
  `## ${home.wip.data.title}`,
  "",
  ...journal.map((e) => `- ${date(e.data.date)} · [${e.data.title}](${SITE}/journal/${e.id}/) (${live.get(e.data.project).data.name})`),
  "",
  `[Read the journal](${SITE}/journal/)`,
  "",
  `## ${home.projects.data.title}`,
  "",
  ...layered.flatMap(({ layer, items }) => [`**${layer.data.title}** · ${oneLine(layer.body)}`, "", ...items.map(project), ""]),
  `## ${home.stack.data.title}`,
  "",
  tech.map((t) => `[${t.data.name}](${SITE}/stack/${t.id}/)`).join(" · "),
  "",
  `## ${home.values.data.title}`,
  "",
  ...values.map((v) => `- **${v.data.title}** ${oneLine(v.body)}`),
  "",
  `More, and my writing, at [odonckers.dev](${SITE}).`,
  "",
];

process.stdout.write(out.join("\n"));
