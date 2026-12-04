import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Stories and essays. One Markdown file per post in src/content/writing/.
const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    published: z.coerce.date(),
    topics: z.array(z.string()).default([]),
    // The one-line takeaway, set apart at the end of the post and on the index.
    lesson: z.string().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

// Things Owen builds. One Markdown file per project in src/content/projects/.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    status: z.enum(["Shipping", "Pre-release", "In progress", "Concept", "Running"]),
    stack: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    // Drafts build locally but stay off the live site until Owen says they can be public.
    draft: z.boolean().default(false),
  }),
});

// What Owen did on a project, one Markdown file per update in src/content/log/.
// Written by hand, by an agent in another repo, or by scripts/entry.mjs. CONTRIBUTING.md is the spec.
const log = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/log" }),
  schema: z.object({
    // Must name a file in src/content/projects/, so only listed projects reach the site.
    project: reference("projects"),
    date: z.coerce.date(),
    status: z.enum(["building", "shipped", "paused", "done"]),
    title: z.string().min(3).max(100),
    links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    draft: z.boolean().default(false),
  }),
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
    // Set when finished. The item leaves the home page a month later and stays on /now/.
    done: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

// What Owen holds to when he designs software. One short Markdown file per value in src/content/values/.
const values = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/values" }),
  schema: z.object({
    title: z.string(),
    // The story in writing/ where this value was learned, if there is one.
    story: reference("writing").optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, projects, log, now, values };
