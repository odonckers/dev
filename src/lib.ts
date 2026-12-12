import { getCollection, type CollectionEntry } from "astro:content";

// Drafts show in `astro dev`, or in a build with DRAFTS=1 for previews, and stay off the live site.
const showDrafts = import.meta.env.DEV || process.env.DRAFTS === "1";
const visible = (e: { data: { draft: boolean } }) => showDrafts || !e.data.draft;

export async function posts(): Promise<CollectionEntry<"writing">[]> {
  return (await getCollection("writing", visible)).sort((a, b) => a.data.order - b.data.order);
}

export async function projects(): Promise<CollectionEntry<"projects">[]> {
  return (await getCollection("projects", visible)).sort((a, b) => a.data.order - b.data.order);
}

export async function orgs(): Promise<CollectionEntry<"orgs">[]> {
  return (await getCollection("orgs", visible)).sort((a, b) => a.data.order - b.data.order);
}

/** Roles Owen has held, the current one first. */
export async function work(): Promise<CollectionEntry<"work">[]> {
  return (await getCollection("work", visible)).sort((a, b) => (b.data.end?.getTime() ?? Infinity) - (a.data.end?.getTime() ?? Infinity) || b.data.start.getTime() - a.data.start.getTime());
}

/** A lane on the timeline at one row: the row's own role starting, another role running through, or empty. */
export type Lane = "start" | "start-up" | "through" | "none";

/**
 * Roles grouped by org for the timeline, the latest org first. Within an org, roles that overlap in time take
 * separate lanes, and each row (one role, latest start at the top) says what every lane draws beside it.
 */
export async function timeline() {
  const [roles, stories] = await Promise.all([work(), posts()]);
  const active = (r: CollectionEntry<"work">, t: Date) => r.data.start <= t && (!r.data.end || r.data.end > t);
  const orgs = [...new Set(roles.map((r) => r.data.org))];
  return orgs.map((org) => {
    const mine = roles.filter((r) => r.data.org === org);
    // Give each role the lowest lane that's free when it starts, oldest first.
    const lane = new Map<string, number>();
    // When each lane frees up; null while its role is still going.
    const laneEnds: (Date | null)[] = [];
    for (const r of [...mine].sort((a, b) => a.data.start.getTime() - b.data.start.getTime())) {
      let i = laneEnds.findIndex((end) => end !== null && end <= r.data.start);
      if (i === -1) i = laneEnds.length;
      laneEnds[i] = r.data.end ?? null;
      lane.set(r.id, i);
    }
    const lanes = laneEnds.length;
    const rows = [...mine].sort((a, b) => b.data.start.getTime() - a.data.start.getTime() || lane.get(a.id)! - lane.get(b.id)!);
    return {
      org,
      start: new Date(Math.min(...mine.map((r) => r.data.start.getTime()))),
      end: mine.some((r) => !r.data.end) ? undefined : new Date(Math.max(...mine.map((r) => r.data.end!.getTime()))),
      lanes,
      rows: rows.map((role, i) => {
        const draw: Lane[] = Array(lanes).fill("none");
        rows.forEach((other, j) => {
          const at = lane.get(other.id)!;
          // A role's line reaches up while it's still going: to now, or to a later row.
          const up = !role.data.end || rows.slice(0, i).some((r) => active(role, r.data.start));
          if (j === i) draw[at] = up ? "start-up" : "start";
          else if (j > i && active(other, role.data.start)) draw[at] = "through";
        });
        return { role, draw, stories: stories.filter((p) => p.data.work.some((w) => w.id === role.id)) };
      }),
    };
  });
}

/** Where a project's updates are read: its org's blog page for it, if it has one. */
export function postsOf(project: CollectionEntry<"projects">, org?: CollectionEntry<"orgs">): string | undefined {
  return org?.data.projectPages && `${org.data.projectPages}${project.id}/`;
}

export const KINDS = { service: "Services", tool: "Tools", language: "Languages", framework: "Frameworks", platform: "Platforms", protocol: "Protocols" } as const;

/** Every tech entry, in order, with the projects, write-ups and stories that list it. */
export async function techs() {
  const [all, ps, js, ws, rs] = await Promise.all([getCollection("tech"), projects(), journal(), posts(), work()]);
  const uses = <T extends { data: { stack: { id: string }[] } }>(items: T[], id: string) => items.filter((e) => e.data.stack.some((s) => s.id === id));
  return all
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name))
    .map((t) => ({ tech: t, projects: uses(ps, t.id), journal: uses(js, t.id), writing: uses(ws, t.id), work: uses(rs, t.id) }));
}

/** Tech entries grouped by kind, services first. */
export async function techByKind() {
  const all = await techs();
  return (Object.keys(KINDS) as (keyof typeof KINDS)[])
    .map((kind) => ({ kind, label: KINDS[kind], items: all.filter((t) => t.tech.data.kind === kind) }))
    .filter((g) => g.items.length > 0);
}

/** The layer a project sits in. Left out, it is one of the projects. */
export const layerOf = (p: CollectionEntry<"projects">) => p.data.layer?.id ?? "projects";

/** Projects grouped by layer, level by level from the ground up. Layers that share a level come together. */
export async function layered() {
  const all = await projects();
  const layers = (await getCollection("layers")).sort((a, b) => a.data.level - b.data.level || a.data.order - b.data.order);
  const groups = layers
    .map((layer) => ({ layer, projects: all.filter((p) => layerOf(p) === layer.id) }))
    .filter((g) => g.projects.length > 0);
  const levels = [...new Set(groups.map((g) => g.layer.data.level))];
  return levels.map((level) => ({ level, groups: groups.filter((g) => g.layer.data.level === level) }));
}

export async function values(): Promise<CollectionEntry<"values">[]> {
  return (await getCollection("values", visible)).sort((a, b) => a.data.order - b.data.order);
}

/** The home page's sections, in order. A draft section hides from the live site. */
export async function homeSections(): Promise<CollectionEntry<"home">[]> {
  return (await getCollection("home", visible)).sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

// ---------- freshness ----------
// Ages count from the build. The deploy workflow rebuilds daily, so they hold without a commit.
export const builtAt = new Date();
const DAY = 86_400_000;
const age = (d: Date) => Math.floor((builtAt.getTime() - d.getTime()) / DAY);

/** A project with no write-up for this long reads as quiet. */
export const QUIET_AFTER_DAYS = 30;
/** After this long, or once marked done, a project leaves the home page. Its write-ups stay in /journal/. */
export const ARCHIVE_AFTER_DAYS = 90;
/** A finished book or course stays on the home page this long. */
export const FINISHED_SHOWN_DAYS = 30;

const newestFirst = <T extends { id: string }>(date: (e: T) => Date) => (a: T, b: T) =>
  date(b).getTime() - date(a).getTime() || b.id.localeCompare(a.id);

export type WriteUp = CollectionEntry<"journal">;

/** Every write-up for a listed project, newest first. Write-ups for a draft project hide with it. */
export async function journal(): Promise<WriteUp[]> {
  // Astro only warns about a bad reference. Fail the build instead, so a PR shows the mistake.
  const known = new Set((await getCollection("projects")).map((p) => p.id));
  const unknown = (await getCollection("journal")).filter((e) => !known.has(e.data.project.id));
  if (unknown.length) {
    const list = unknown.map((e) => `${e.id} -> "${e.data.project.id}"`).join(", ");
    throw new Error(`src/content/journal: unknown project in ${list}. Use a file name from src/content/projects/: ${[...known].join(", ")}.`);
  }
  const listed = new Set((await projects()).map((p) => p.id));
  return (await getCollection("journal", visible))
    .filter((e) => listed.has(e.data.project.id))
    .sort(newestFirst((e) => e.data.date));
}

export type Freshness = "active" | "quiet" | "archived";

export interface Thread {
  project: CollectionEntry<"projects">;
  updates: WriteUp[]; // newest first, never empty
  freshness: Freshness;
}

/** One thread per project that has write-ups, the most recently touched first. */
export async function threads(): Promise<Thread[]> {
  const byId = new Map((await projects()).map((p) => [p.id, p]));
  const grouped = new Map<string, WriteUp[]>();
  for (const e of await journal()) grouped.set(e.data.project.id, [...(grouped.get(e.data.project.id) ?? []), e]);
  return [...grouped].map(([id, updates]) => {
    const latest = updates[0].data;
    const days = age(latest.date);
    const freshness: Freshness =
      latest.status === "done" || days > ARCHIVE_AFTER_DAYS ? "archived" : days > QUIET_AFTER_DAYS ? "quiet" : "active";
    return { project: byId.get(id)!, updates, freshness };
  });
}

export type NowItem = CollectionEntry<"now">;

/** Reading, study and curiosity. `current` is what's open now; `finished` is everything done. */
export async function nowItems(): Promise<{ current: NowItem[]; recent: NowItem[]; finished: NowItem[] }> {
  const all = await getCollection("now", visible);
  const current = all.filter((n) => !n.data.done).sort(newestFirst((n) => n.data.since));
  const finished = all.filter((n) => n.data.done).sort(newestFirst((n) => n.data.done!));
  const recent = finished.filter((n) => age(n.data.done!) <= FINISHED_SHOWN_DAYS);
  return { current, recent, finished };
}

/** The newest date across write-ups and now items: what "last updated" means on the site. */
export async function lastUpdated(): Promise<Date | undefined> {
  const dates = [
    ...(await journal()).map((e) => e.data.date),
    ...(await getCollection("now", visible)).flatMap((n) => [n.data.since, n.data.done ?? n.data.since]),
  ];
  return dates.length ? new Date(Math.max(...dates.map((d) => d.getTime()))) : undefined;
}

// Frontmatter dates are calendar days, parsed as UTC midnight. Format them in UTC so they don't shift.
const dayFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
export const day = (d: Date) => dayFmt.format(d);
export const month = (d: Date) => monthFmt.format(d);
export const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Rough reading time, so a reader can tell a spike note from a long write-up. */
export const minutes = (body = "") => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 230));
