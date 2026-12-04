import { getCollection, type CollectionEntry } from "astro:content";

// Drafts show in `astro dev` and stay off the built site.
const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;

export async function posts(): Promise<CollectionEntry<"writing">[]> {
  return (await getCollection("writing", visible)).sort((a, b) => a.data.order - b.data.order);
}

export async function projects(): Promise<CollectionEntry<"projects">[]> {
  return (await getCollection("projects", visible)).sort((a, b) => a.data.order - b.data.order);
}

export const statusTone: Record<CollectionEntry<"projects">["data"]["status"], string> = {
  Running: "success",
  Shipping: "success",
  "Pre-release": "accent",
  "In progress": "neutral",
  Concept: "outline",
};
