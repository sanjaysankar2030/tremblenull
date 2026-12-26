import MermaidRenderer from "@/app/components/MermaidRenderer";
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
	<div className="flex justify-center">
	  <Link
	    href="/blog"
	    className="inline-flex items-center gap-2 text-xl text-foreground/45 hover:text-[#bfecac] transition-colors underline "
	  >

	    <span>← </span>
	    <div>  </div>
            <span>All articles</span>
          </Link>
	</div>

        {/* Article Hero */}
        <header className="relative mt-24 mb-20 pb-12 border-b
          border-foreground/10">

          <div className="relative">


	    <h1 className="max-w-4xl mx-auto text-5xl sm:text-7xl
			   font-bold tracking-[-0.055em] leading-[1.05] text-center">
	      {post.title}
	    </h1>

	    <p className="max-w-2xl mx-auto mt-8 text-lg sm:text-xl
			  leading-relaxed text-foreground/55 text-center">
	      {post.description}
	    </p>

            <div className="flex justify-center gap-4 mt-10 text-xs text-foreground/40">

              <time dateTime={post.date}>
                {post.date}
              </time>

            </div>
          </div>
        </header>

<div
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
>
  <MermaidRenderer html={html} />
</div>
	{/* Footer */}
	<footer className="max-w-3xl mx-auto mt-24 pt-8 border-t border-foreground/10 flex justify-center">

	  <Link
	    href="/blog"
	    className="text-xl text-foreground/50 hover:text-[#bfecac] transition-colors underline"
	  >
	    <span>← </span>
	    <span>Back to all articles</span>
	  </Link>

	</footer>

      </article>
    </main>
  );
}
