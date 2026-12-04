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

export async function values(): Promise<CollectionEntry<"values">[]> {
  return (await getCollection("values", visible)).sort((a, b) => a.data.order - b.data.order);
}

// ---------- freshness ----------
// Ages count from the build. The deploy workflow rebuilds daily, so they hold without a commit.
export const builtAt = new Date();
const DAY = 86_400_000;
const age = (d: Date) => Math.floor((builtAt.getTime() - d.getTime()) / DAY);

/** A project with no update for this long reads as quiet. */
export const QUIET_AFTER_DAYS = 30;
/** After this long, or once marked done, a project leaves the home page. Its updates stay in /log/. */
export const ARCHIVE_AFTER_DAYS = 90;
/** A finished book or course stays on the home page this long. */
export const FINISHED_SHOWN_DAYS = 30;

const newestFirst = <T extends { id: string }>(date: (e: T) => Date) => (a: T, b: T) =>
  date(b).getTime() - date(a).getTime() || b.id.localeCompare(a.id);

/** Every update for a listed project, newest first. Updates for a draft project hide with it. */
export async function log(): Promise<CollectionEntry<"log">[]> {
  // Astro only warns about a bad reference. Fail the build instead, so a PR shows the mistake.
  const known = new Set((await getCollection("projects")).map((p) => p.id));
  const unknown = (await getCollection("log")).filter((e) => !known.has(e.data.project.id));
  if (unknown.length) {
    const list = unknown.map((e) => `${e.id} -> "${e.data.project.id}"`).join(", ");
    throw new Error(`src/content/log: unknown project in ${list}. Use a file name from src/content/projects/: ${[...known].join(", ")}.`);
  }
  const listed = new Set((await projects()).map((p) => p.id));
  return (await getCollection("log", visible))
    .filter((e) => listed.has(e.data.project.id))
    .sort(newestFirst((e) => e.data.date));
}

export type Freshness = "active" | "quiet" | "archived";

export interface Thread {
  project: CollectionEntry<"projects">;
  updates: CollectionEntry<"log">[]; // newest first, never empty
  freshness: Freshness;
}

/** One thread per project that has updates, the most recently touched first. */
export async function threads(): Promise<Thread[]> {
  const byId = new Map((await projects()).map((p) => [p.id, p]));
  const grouped = new Map<string, CollectionEntry<"log">[]>();
  for (const e of await log()) grouped.set(e.data.project.id, [...(grouped.get(e.data.project.id) ?? []), e]);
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

/** The newest date across log updates and now items: what "last updated" means on the site. */
export async function lastUpdated(): Promise<Date | undefined> {
  const dates = [
    ...(await log()).map((e) => e.data.date),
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
