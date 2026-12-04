import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { log, projects } from "../lib";
import { site, url } from "../site";

export async function GET(context: APIContext) {
  const names = new Map((await projects()).map((p) => [p.id, p.data.name]));
  return rss({
    title: `${site.name}: log`,
    description: "Updates from the projects Owen Donckers is building.",
    site: context.site!,
    items: (await log()).map((e) => ({
      title: `${names.get(e.data.project.id)}: ${e.data.title}`,
      description: e.body?.trim() || e.data.title,
      pubDate: e.data.date,
      link: url(`/projects/${e.data.project.id}/#u-${e.id}`),
      categories: [e.data.status],
    })),
  });
}
