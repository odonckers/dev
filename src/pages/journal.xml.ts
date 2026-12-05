import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { journal, projects } from "../lib";
import { site, url } from "../site";

export async function GET(context: APIContext) {
  const names = new Map((await projects()).map((p) => [p.id, p.data.name]));
  return rss({
    title: `${site.name}: journal`,
    description: "What Owen Donckers worked on each day, why, and what was involved.",
    site: context.site!,
    items: (await journal()).map((e) => ({
      title: `${names.get(e.data.project.id)}: ${e.data.title}`,
      description: e.data.summary,
      pubDate: e.data.date,
      link: url(`/journal/${e.id}/`),
      categories: [e.data.kind, e.data.status],
    })),
  });
}
