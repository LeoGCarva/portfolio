import { formatLongDate, isoDay } from "@/lib/format";
import { getLatestPosts, STUDY_JOURNAL_URL } from "@/lib/study-journal";
import { ExternalLink, Section, SectionIntro, SectionTitle } from "../Section";

/** Two, side by side: a third would sit alone on its own row. */
const POSTS_SHOWN = 2;

/** Latest Study Journal posts. Server component; the data is cached (see lib/study-journal.ts). */
export async function Blog() {
  const posts = await getLatestPosts(POSTS_SHOWN);

  return (
    <Section id="blog" tone="band" className="flex flex-col gap-[clamp(40px,3.6vw,68px)]">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-[18px]">
        <div className="flex flex-col gap-[18px]">
          <SectionTitle id="blog">Blog</SectionTitle>
          <SectionIntro>The latest entries from Study Journal, my study log.</SectionIntro>
        </div>
        <div data-reveal>
          <ExternalLink href={STUDY_JOURNAL_URL}>Open Study Journal</ExternalLink>
        </div>
      </div>

      {posts.length > 0 ? (
        <ul className="flex flex-wrap gap-x-[clamp(32px,4.6vw,88px)] gap-y-12">
          {posts.map((post) => (
            <li key={post.slug} data-reveal className="min-w-0 flex-[1_1_400px]">
              <article className="flex h-full flex-col gap-4 border-t border-black pt-7">
                <p className="text-base leading-[1.5]">
                  {post.publishedAt && (
                    <>
                      <time dateTime={isoDay(post.publishedAt)}>{formatLongDate(post.publishedAt)}</time>,{" "}
                    </>
                  )}
                  {post.readingMinutes} min read
                </p>
                <h3 className="font-display text-[clamp(27px,1.92vw,36px)] leading-[1.12] tracking-[-0.014em] text-balance">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener"
                    className="-my-2 inline-block py-2 decoration-1 underline-offset-[7px] hover:underline"
                  >
                    {post.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                {/* 30.24em = 54ch in Hanken Grotesk. */}
                {post.excerpt && <p className="max-w-[30.24em] leading-[1.65]">{post.excerpt}</p>}
              </article>
            </li>
          ))}
        </ul>
      ) : (
        // Not in the design: only when the blog API returned no posts, so the section is never empty.
        <p data-reveal className="border-t border-black pt-7">
          Coming soon: the next Study Journal entry will show up here as soon as it’s published.
        </p>
      )}
    </Section>
  );
}
