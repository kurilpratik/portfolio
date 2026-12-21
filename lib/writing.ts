import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

export type PostMeta = {
  title: string;
  /** ISO date, e.g. "2026-12-20". Required to publish. */
  date?: string;
  description?: string;
  draft?: boolean;
};

export type Post = PostMeta & { slug: string; date: string };

export async function loadPost(slug: string) {
  const mod = await import(`@/content/writing/${slug}.mdx`);
  return { meta: mod.meta as PostMeta, Body: mod.default as ComponentType };
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const files = await readdir(path.join(process.cwd(), "content/writing"));
  const posts: Post[] = [];
  for (const file of files) {
    if (!file.endsWith(".mdx")) continue;
    const slug = file.slice(0, -".mdx".length);
    const { meta } = await loadPost(slug);
    if (meta.draft) continue;
    if (!meta.date) throw new Error(`content/writing/${file} needs a date to be published`);
    posts.push({ ...meta, date: meta.date, slug });
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
