import { formatLongDate, isoDay } from "@/lib/format";
import { getLatestPosts, STUDY_JOURNAL_URL } from "@/lib/study-journal";
import { ExternalLink, Section, SectionAside } from "../Section";

const POSTS_SHOWN = 3;

/** Latest Study Journal posts. Server component; the data is cached (see lib/study-journal.ts). */
export async function Blog() {
  const posts = await getLatestPosts(POSTS_SHOWN);

  return (
    <Section
      id="blog"
      title="Blog"
      band
      aside={
        <SectionAside text="The latest entries from Study Journal, my study log.">
          <ExternalLink href={STUDY_JOURNAL_URL}>Open Study Journal</ExternalLink>
        </SectionAside>
      }
    >
      <ol className="m-0 list-none border-b border-line p-0">
        {posts.map((post) => (
          <li key={post.slug} data-reveal className="border-t border-line">
            <a
              href={post.url}
              target="_blank"
              rel="noopener"
              className="group flex flex-wrap gap-x-14 gap-y-3.5 py-9 no-underline"
            >
              <span className="flex flex-[0_0_180px] flex-col items-start gap-2.5 text-[15px] text-muted">
                {post.publishedAt && (
                  <time dateTime={isoDay(post.publishedAt)}>{formatLongDate(post.publishedAt)}</time>
                )}
                <span>{post.readingMinutes} min read</span>
                {post.isNew && (
                  <span className="bg-black px-2.5 py-1 text-xs font-medium tracking-[0.04em] text-white">
                    New
                  </span>
                )}
              </span>
              <span className="flex min-w-0 flex-[1_1_480px] flex-col gap-3">
                <span className="font-display text-[clamp(28px,2.2vw,40px)] leading-[1.12] tracking-[-0.015em] decoration-1 underline-offset-8 group-hover:underline"
                >
                  {post.title}
                </span>
                {post.excerpt && (
                  <span className="max-w-[37.2em] leading-[1.65] text-muted">
                    {post.excerpt}
                  </span>
                )}
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}

        {/* Not in the design: only when the blog API returned no posts, so the section is never empty. */}
        {posts.length === 0 && (
          <li data-reveal className="flex flex-wrap gap-x-14 gap-y-3.5 border-t border-line py-9">
            <span className="flex-[0_0_180px] text-[15px] text-faint">Coming soon</span>
            <span className="flex-[1_1_480px] text-muted">
              The next Study Journal entry will show up here as soon as it’s published.
            </span>
          </li>
        )}
      </ol>
    </Section>
  );
}
