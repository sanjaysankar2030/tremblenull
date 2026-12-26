import fs from "node:fs";
import rehypeMermaid from "rehype-mermaid";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

const POSTS_DIR = path.join(
  process.cwd(),
  "content",
  "posts"
);

export function getAllPosts() {
  const files = fs.readdirSync(POSTS_DIR);

  return files
    .filter(file => file.endsWith(".md"))
    .map(file => {
      const slug = file.replace(/\.md$/, "");
      const source = fs.readFileSync(
        path.join(POSTS_DIR, file),
        "utf8"
      );

      const { data, content } = matter(source);

      return {
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        tags: data.tags ?? [],
        published: data.published ?? false,
        content
      };
    })
    .filter(post => post.published)
    .sort(
      (a, b) =>
        new Date(b.date).getTime() -
        new Date(a.date).getTime()
    );
}

export async function renderMarkdown(content: string) {
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeMermaid, {
      strategy: "pre-mermaid",
    })
    .use(rehypeStringify)
    .process(content);

  return result.toString();
}
