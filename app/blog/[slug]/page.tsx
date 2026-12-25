
import { getAllPosts, renderMarkdown } from "@/lib/posts";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = getAllPosts().find(
    (post) => post.slug === slug
  );

  if (!post) notFound();

  const html = await renderMarkdown(post.content);

  return (
    <main className="min-h-screen bg-background text-foreground px-6">

      <article className="mx-auto max-w-5xl pt-12 pb-32">

        {/* Navigation */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm
            text-foreground/45 hover:text-[#bfecac]
            transition-colors"
        >
          <span>←</span>
          <span>All articles</span>
        </Link>

        {/* Article Hero */}
        <header className="relative mt-24 mb-20 pb-12 border-b
          border-foreground/10">

          {/* Decorative accent */}
          <div className="absolute -top-16 -left-12
            w-64 h-64 rounded-full blur-3xl
            bg-[#bfecac]/[0.07] pointer-events-none" />

          <div className="relative">

            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-[#bfecac]" />

              <p className="text-xs font-semibold uppercase
                tracking-[0.25em] text-[#bfecac]">
                Engineering Journal
              </p>
            </div>

            <h1 className="max-w-4xl text-5xl sm:text-7xl
              font-bold tracking-[-0.055em] leading-[1.05]">
              {post.title}
            </h1>

            <p className="max-w-2xl mt-8 text-lg sm:text-xl
              leading-relaxed text-foreground/55">
              {post.description}
            </p>

            <div className="flex items-center gap-4 mt-10
              text-xs text-foreground/40">

              <time dateTime={post.date}>
                {post.date}
              </time>

              <span className="w-1 h-1 rounded-full
                bg-foreground/30" />

              <span>Technical Notes</span>

            </div>
          </div>
        </header>

	<article
	  className="
		     prose prose-lg
		     dark:prose-invert
		     max-w-none
		     prose-headings:font-semibold
		     prose-headings:tracking-tight
		     prose-p:leading-8
		     prose-a:text-blue-500
		     prose-pre:bg-[#171819]
		     prose-pre:border
		     prose-pre:border-white/10
		     "
	  dangerouslySetInnerHTML={{ __html: html }}
	/>
        {/* Footer */}
        <footer className="max-w-3xl mx-auto mt-24
          pt-8 border-t border-foreground/10">

          <Link
            href="/blog"
            className="text-sm text-foreground/50
              hover:text-[#bfecac] transition-colors"
          >
            ← Back to all articles
          </Link>

        </footer>

      </article>
    </main>
  );
}
