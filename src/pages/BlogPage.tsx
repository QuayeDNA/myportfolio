import { useReveal } from "../hooks/useReveal";
import { usePageMeta } from "../hooks/usePageMeta";
import { SectionHeader } from "../components/layout/SectionHeader";
import { blogPosts, blogMeta } from "../data/portfolioData";

export function BlogPage() {
  usePageMeta({ title: "Field Notes", description: `${blogMeta.placeholder} ${blogMeta.placeholderSub}` });
  const reveal = useReveal<HTMLElement>();

  return (
    <div className="w-full bg-paper">
      <SectionHeader number="§ 05" title="Field Notes" right="BLOG" />

      <section
        ref={reveal.ref}
        className={`reveal ${reveal.isVisible ? "visible" : ""} border-b-2 border-ink`}
      >
        {blogPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center border-b-2 border-ink px-8 py-20 text-center lg:px-12">
            <span className="mb-6 font-mono text-[64px] text-ink/[0.04] font-black leading-none select-none">
              ✎
            </span>
            <h2 className="font-display text-2xl font-black leading-tight text-ink mb-3">
              {blogMeta.placeholder}
            </h2>
            <p className="max-w-lg font-body text-base leading-relaxed text-ink-muted">
              {blogMeta.placeholderSub}
            </p>
          </div>
        ) : (
          <div className="divide-y-2 divide-ink border-b-2 border-ink">
            {(blogPosts as unknown as any[]).map((post: any) => (
              <article key={post.id} className="p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs tabular-nums text-ink-faint">
                    {post.date}
                  </span>
                  <span className="h-1 w-1 bg-accent" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="font-display text-xl font-black leading-tight text-ink mb-2">
                  {post.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-ink-muted mb-3">
                  {post.excerpt}
                </p>
                {post.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag: string) => (
                      <span key={tag} className="tag-outline">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
