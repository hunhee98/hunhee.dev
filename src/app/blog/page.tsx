import type { Metadata } from "next";
import Link from "next/link";
import { getEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "블로그",
  description: "AI-Native 워크플로우로 만들고 배운 것들의 기록",
};

export default function BlogPage() {
  const posts = getEntries("blog");

  return (
    <div className="pt-6">
      <h1 className="font-serif text-2xl font-semibold tracking-tight">블로그</h1>
      <p className="mt-3 text-muted">
        만들면서 배운 것들을 기록합니다.
      </p>
      <ul className="mt-10 flex flex-col gap-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <span className="text-sm text-muted">{post.meta.date}</span>
              <h2 className="mt-1 font-medium group-hover:underline">
                {post.meta.title}
              </h2>
              {post.meta.description && (
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {post.meta.description}
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
