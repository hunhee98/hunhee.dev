import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getEntries, getEntry } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getEntries("blog").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getEntry("blog", slug);
  if (!post) return {};
  return { title: post.meta.title, description: post.meta.description };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getEntry("blog", slug);
  if (!post) notFound();

  return (
    <article className="pt-6">
      <header>
        <span className="text-sm text-muted">{post.meta.date}</span>
        <h1 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight">
          {post.meta.title}
        </h1>
      </header>
      <div className="prose prose-stone mt-10 max-w-none dark:prose-invert">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
