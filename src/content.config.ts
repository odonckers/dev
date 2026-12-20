import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Articles: stories and essays. One Markdown file per post in src/content/articles/.
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    published: z.coerce.date(),
    topics: z.array(z.string()).default([]),
    // Slugs from src/content/tech/ the story involved.
    stack: z.array(reference("tech")).default([]),
    // Roles from src/content/work/ the story comes out of. The role lists it on the timeline.
    work: z.array(reference("work")).default([]),
    // The one-line takeaway, set apart at the end of the post and on the index.
    lesson: z.string().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

// The layers Owen's work stacks in, one file each in src/content/layers/. Level 0 is the ground; layers that
// share a level sit side by side. The body is the words under the layer's heading.
const layers = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/layers" }),
  schema: z.object({
    title: z.string(),
    level: z.number().int().min(0),
    order: z.number().default(100),
  }),
});

// The services, tools and languages Owen works with, one file each in src/content/tech/. The file name is the
// slug products, write-ups and stories list under `stack`. The body says how Owen uses it.
const tech = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/tech" }),
  schema: z.object({
    name: z.string(),
    kind: z.enum(["service", "tool", "language", "framework", "platform", "protocol"]),
    // Its own home on the web.
    href: z.string().url(),
    // Its brand's mark: a Simple Icons slug, copied into src/logos/ by scripts/logos.mjs. The company's mark is fine
    // when the product has none of its own.
    logo: z.string().regex(/^[a-z0-9]+$/, "a Simple Icons slug, such as postgresql").optional(),
    order: z.number().default(100),
  }),
});

// Organizations Owen owns or works for, one file each in src/content/orgs/. A product names its org with `org:`.
const orgs = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/orgs" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      // owner: a company Owen runs, listed under "What I run". employer: where Owen works; its roles show on the
      // work timeline and its products stay out of the layers.
      relation: z.enum(["owner", "employer"]).default("owner"),
      // Its own site.
      href: z.string().url().optional(),
      // Where its products' posts are listed: each product's are at `${projectPages}${product id}/`.
      projectPages: z.string().url().optional(),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }).refine((d) => !d.cover || d.coverAlt, { message: "a cover needs coverAlt", path: ["coverAlt"] }),
});

// Roles Owen has held, one file per role in src/content/work/. The body says what the role is.
const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: z.object({
    title: z.string(),
    // A file name in src/content/orgs/.
    org: reference("orgs"),
    // Products worked on in the role: file names in src/content/products/ that belong to the same org.
    products: z.array(reference("products")).default([]),
    start: z.coerce.date(),
    // Left out while Owen still holds the role.
    end: z.coerce.date().optional(),
    // Slugs from src/content/tech/ the role used.
    stack: z.array(reference("tech")).default([]),
    // Tie-break when several roles share a start date, such as the parallel Watchtower titles.
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }).refine((d) => !d.end || d.end > d.start, { message: "a role ends after it starts", path: ["end"] }),
});

// Things Owen builds. One Markdown file per product in src/content/products/.
const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      status: z.enum(["Shipping", "Pre-release", "In progress", "Concept", "Running"]),
      // Slugs from src/content/tech/.
      stack: z.array(reference("tech")).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
      // open: the source is public. closed: a private repo, written about in the open but never linked or quoted.
      source: z.enum(["open", "closed"]).default("open"),
      // GitHub repos ("owner/name") whose daily work the journal routine writes up under this product.
      repos: z.array(z.string().regex(/^[\w.-]+\/[\w.-]+$/, "use owner/name")).default([]),
      // A picture of the thing itself: a screenshot, a diagram, a photo. Kept beside the file.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Which layer it sits in: a file name in src/content/layers/, without .md. Left out, it is one of the products.
      layer: reference("layers").optional(),
      // The organization it belongs to: a file name in src/content/orgs/. Its updates live on the org's blog, not
      // in this site's journal, so an org product lists no `repos`.
      org: reference("orgs").optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      // Drafts build locally but stay off the live site until Owen says they can be public.
      draft: z.boolean().default(false),
    })
      .refine((d) => !d.cover || d.coverAlt, { message: "a cover needs coverAlt", path: ["coverAlt"] })
      .refine((d) => !d.org || d.repos.length === 0, { message: "an org product posts on its org's blog, so leave out repos", path: ["repos"] }),
});

// Work initiatives. One Markdown file per project in src/content/projects/. Each has a page at /projects/<id>/.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Roles from src/content/work/ the project was worked on during. The role lists it on the timeline.
    work: z.array(reference("work")).default([]),
    // Products from src/content/products/ the project was built on.
    products: z.array(reference("products")).default([]),
    start: z.coerce.date().optional(),
    end: z.coerce.date().optional(),
    // Slugs from src/content/tech/ the project used.
    stack: z.array(reference("tech")).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }).refine((d) => !d.end || !d.start || d.end > d.start, { message: "a project ends after it starts", path: ["end"] }),
});

// What Owen worked on, one write-up per product per day, in src/content/journal/.
// Each write-up is a folder: index.md plus any pictures it uses. CONTRIBUTING.md is the spec.
const journal = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/journal" }),
  schema: ({ image }) =>
    z.object({
      // Must name a file in src/content/products/, so only listed products reach the site.
      product: reference("products"),
      date: z.coerce.date(),
      title: z.string().min(3).max(90),
      // One or two sentences: the hook on cards, in feeds and in link previews.
      summary: z.string().min(20).max(280),
      // What kind of day it was.
      kind: z.enum(["spike", "build", "fix", "ship", "research", "design"]),
      // Where the product stands after this day.
      status: z.enum(["building", "shipped", "paused", "done"]),
      // hand: Owen wrote it. routine: the daily routine drafted it from the day's work and Owen merged it.
      by: z.enum(["hand", "routine"]).default("hand"),
      // Slugs from src/content/tech/ the day's work used.
      stack: z.array(reference("tech")).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
      draft: z.boolean().default(false),
    }).refine((d) => !d.cover || d.coverAlt, { message: "a cover needs coverAlt", path: ["coverAlt"] }),
});

// What Owen is reading, studying and curious about, one file per item in src/content/now/.
const now = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/now" }),
  schema: z.object({
    kind: z.enum(["reading", "studying", "curious"]),
    title: z.string().min(2).max(100),
    by: z.string().optional(),
    href: z.string().url().optional(),
    since: z.coerce.date(),
    // Set when finished. It stays on the home page, marked finished.
    done: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

// What Owen holds to when he designs software. One short Markdown file per value in src/content/values/.
const values = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/values" }),
  schema: z.object({
    title: z.string(),
    // The article in articles/ where this value was learned, if there is one.
    story: reference("articles").optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

// The home page, one Markdown file per section in src/content/home/. The file name is the section's #anchor,
// `order` sets its place, and the body is the words under its heading. `shows` picks what fills the rest.
const home = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/home" }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    shows: z.enum(["hero", "text", "points", "steps", "journal", "now", "values", "articles", "products", "tech", "work", "keys"]).default("text"),
    // For points, steps and keys: the rows themselves. `gate` marks the step a person must approve.
    items: z.array(z.object({ title: z.string(), text: z.string().default(""), gate: z.boolean().default(false) })).default([]),
    // Buttons under the section. A path like /journal/ or an anchor like #build.
    actions: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    // The name the statusline shows while this section is on screen.
    file: z.string().optional(),
    // The section's short name in the rail. Defaults to the file name.
    label: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { orgs, work, layers, tech, articles, products, projects, journal, now, values, home };
