
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-12 sm:py-20">

      <div className="mx-auto max-w-4xl">

        {/* Navigation */}
        <nav className="flex items-center justify-between border-b border-foreground/10 pb-5">

          <Link
            href="/"
            className="text-sm font-bold tracking-tight transition-colors hover:text-[#bfecac]"
          >
            tremblenull
          </Link>

          <div className="flex gap-6 text-sm text-foreground/50">
            <Link
              href="/"
              className="transition-colors hover:text-[#bfecac]"
            >
              Home
            </Link>

            <span className="text-[#bfecac]">Blog</span>
          </div>
        </nav>

        {/* Hero */}
        <header className="relative py-24 sm:py-32">

          <div className="absolute top-16 -left-16 w-72 h-72 rounded-full
            bg-[#bfecac]/[0.06] blur-3xl pointer-events-none" />

          <div className="relative">

            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-[#bfecac]" />

            </div>

            <h1 className="max-w-3xl text-5xl sm:text-7xl font-bold
              tracking-[-0.055em] leading-[1.05]">
              Writing & Engineering.
            </h1>

            <p className="mt-8 max-w-xl text-base sm:text-lg leading-8 text-foreground/55">
              Notes from building systems, understanding software,
              exploring computer science and experimenting with ideas.
            </p>

            <div className="mt-10 flex items-center gap-3 text-xs text-foreground/40">
              <span>{posts.length} published articles</span>
            </div>

          </div>
        </header>

        {/* Articles */}
        <section>

          <div className="mb-5 flex items-center justify-between border-b border-foreground/10 pb-4">

            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/50">
              Published Articles
            </h2>

            <span className="text-xs font-mono text-foreground/40">
              INDEX / {String(posts.length).padStart(2, "0")}
            </span>

          </div>

          <div className="divide-y divide-foreground/10">

            {posts.map((post, index) => (

              <article key={post.slug} className="group">

                <Link
                  href={`/blog/${post.slug}`}
                  className="block -mx-4 px-4 py-8 rounded-lg
                    transition-colors duration-200
                    hover:bg-[#bfecac]/[0.035]"
                >

                  <div className="flex items-start justify-between gap-6">

                    <div className="flex-1 min-w-0">

                      <div className="flex items-center gap-3 mb-4">

                        <span className="font-mono text-xs text-[#bfecac]/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>

			<span className="block w-[calc(100%-120px)] mx-auto h-px bg-foreground/20" />

                        <time className="text-xs text-foreground/40">
                          {post.date}
                        </time>

                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold
                        tracking-tight leading-snug
                        transition-colors duration-200
                        group-hover:text-[#bfecac]">
                        {post.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-7 text-foreground/55">
                        {post.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-2">

                        {post.tags.map((tag: string) => (

                          <span
                            key={tag}
                            className="rounded-md border border-foreground/10
                              px-2.5 py-1 text-[11px] text-foreground/45
                              transition-colors
                              group-hover:border-[#bfecac]/20
                              group-hover:text-[#bfecac]/75"
                          >
                            {tag}
                          </span>

                        ))}

                      </div>

                    </div>

                    <span className="mt-1 text-lg text-foreground/25
                      transition-all duration-200
                      group-hover:translate-x-1
                      group-hover:text-[#bfecac]">
                      →
                    </span>

                  </div>

                </Link>

              </article>

            ))}

            {posts.length === 0 && (
              <p className="py-16 text-center text-sm text-foreground/40">
                No articles published yet.
              </p>
            )}

          </div>

        </section>

        {/* Footer */}
        <footer className="mt-24 border-t border-foreground/10 pt-8">

          <div className="flex flex-col sm:flex-row justify-between gap-4">

            <p className="text-xs text-foreground/40">
              Built with curiosity. Powered by Markdown.
            </p>

            <Link
              href="/"
              className="text-xs text-foreground/40
                transition-colors hover:text-[#bfecac]"
            >
              ← Back to tremblenull
            </Link>

          </div>

        </footer>

      </div>
    </main>
  );
}
