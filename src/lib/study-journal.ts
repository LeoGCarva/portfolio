import { cacheLife } from "next/cache";
import { z } from "zod";

/** Base URL of the Study Journal (Leonardo's blog). Override with STUDY_JOURNAL_URL. */
export const STUDY_JOURNAL_URL = (
  process.env.STUDY_JOURNAL_URL || "https://study-journal.up.railway.app"
).replace(/\/+$/, "");

/** The fields we use from GET /api/posts (see ~/projects/blog, apps/api/src/posts.ts → toSummary). */
const postSchema = z.object({
  slug: z.string(),
  title: z.string(),
  excerpt: z.string().catch(""),
  publishedAt: z.string().nullable().catch(null),
  readingMinutes: z.number().catch(1),
});

export type PostSummary = z.infer<typeof postSchema> & {
  url: string;
  /** Newest post, published in the last 14 days → "Novo" badge. */
  isNew: boolean;
};

const NEW_FOR_MS = 14 * 24 * 60 * 60 * 1000;

async function fetchPosts() {
  const response = await fetch(`${STUDY_JOURNAL_URL}/api/posts`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GET /api/posts → HTTP ${response.status}`);
  return z.array(postSchema).parse(await response.json());
}

/**
 * The latest published posts, newest first.
 *
 * Cached ('use cache'): the result is part of the prerendered page and is refreshed
 * at most once an hour. If the API fails (the Railway service sleeps when idle, so the
 * first request can fail), it retries once; if it still fails it returns [] and caches
 * that for only a few minutes, so the section shows its placeholder instead of breaking.
 */
export async function getLatestPosts(limit = 3): Promise<PostSummary[]> {
  "use cache";

  let posts;
  try {
    posts = await fetchPosts().catch(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      return fetchPosts();
    });
  } catch (error) {
    console.error("[study-journal] could not load posts:", error);
    cacheLife("minutes");
    return [];
  }

  cacheLife("hours");
  const now = Date.now();
  return posts.slice(0, limit).map((post, index) => ({
    ...post,
    url: `${STUDY_JOURNAL_URL}/posts/${encodeURIComponent(post.slug)}`,
    isNew:
      index === 0 && post.publishedAt !== null && now - Date.parse(post.publishedAt) <= NEW_FOR_MS,
  }));
}
