import { defineCollection } from "astro:content";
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

// Free-standing Markdown sections of the home page, such as interests.
const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({ title: z.string() }),
});

export const collections = { writing, projects, pages };
