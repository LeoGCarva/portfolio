import { formatLongDate, isoDay } from "@/lib/format";
import { getLatestPosts, STUDY_JOURNAL_URL } from "@/lib/study-journal";
import { Section, SectionAside, textLinkClass } from "../Section";

const POSTS_SHOWN = 3;

/** Latest Study Journal posts. Server component; the data is cached (see lib/study-journal.ts). */
export async function Blog() {
  const posts = await getLatestPosts(POSTS_SHOWN);

  return (
    <Section
      id="blog"
      title="Blog"
      aside={
        <SectionAside text="Os três registros mais recentes do Study Journal, meu diário de estudos.">
          <a href={STUDY_JOURNAL_URL} target="_blank" rel="noopener" className={textLinkClass}>
            Abrir o Study Journal
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </SectionAside>
      }
    >
      <ol className="m-0 list-none border-b border-line p-0">
        {posts.map((post) => (
          <li key={post.slug} className="border-t border-line">
            <a
              href={post.url}
              target="_blank"
              rel="noopener"
              className="group flex flex-wrap gap-x-14 gap-y-4 py-11 no-underline"
            >
              <span className="flex flex-[0_0_200px] flex-col items-start gap-3 text-[15px] text-muted">
                {post.publishedAt && (
                  <time dateTime={isoDay(post.publishedAt)}>{formatLongDate(post.publishedAt)}</time>
                )}
                <span>{post.readingMinutes} min de leitura</span>
                {post.isNew && (
                  <span className="bg-ivory px-2.5 py-1 text-xs font-medium tracking-[0.04em] text-black">
                    Novo
                  </span>
                )}
              </span>
              <span className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
                <span
                  lang="en"
                  className="font-display text-[clamp(30px,2.6vw,48px)] leading-[1.1] tracking-[-0.01em] decoration-1 underline-offset-8 group-hover:underline"
                >
                  {post.title}
                </span>
                {post.excerpt && (
                  <span lang="en" className="max-w-[37.2em] leading-[1.65] text-muted">
                    {post.excerpt}
                  </span>
                )}
                <span className="sr-only">(abre em nova aba)</span>
              </span>
            </a>
          </li>
        ))}

        {posts.length < POSTS_SHOWN && (
          <li className="flex flex-wrap gap-x-14 gap-y-4 border-t border-line py-11">
            <span className="flex-[0_0_200px] text-[15px] text-dim">Em breve</span>
            <span className="flex-[1_1_480px] text-muted">
              O próximo registro do Study Journal aparece aqui assim que for publicado.
            </span>
          </li>
        )}
      </ol>
    </Section>
  );
}
