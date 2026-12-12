import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { posts } from "../lib";
import { site, url } from "../site";

export async function GET(context: APIContext) {
  return rss({
    title: `${site.name}: articles`,
    description: site.description,
    site: context.site!,
    items: (await posts()).map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.published,
      link: url(`/articles/${p.id}/`),
    })),
  });
}
