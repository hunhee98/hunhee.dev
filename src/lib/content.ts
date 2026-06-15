import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const contentRoot = path.join(process.cwd(), "content");

export type Attachment = {
  type: "pdf" | "pptx";
  src: string;
  label?: string;
};

export type Frontmatter = {
  title: string;
  description?: string;
  date?: string;
  period?: string;
  tags?: string[];
  links?: { label: string; href: string }[];
  attachment?: Attachment;
  draft?: boolean;
};

export type Entry = {
  slug: string;
  meta: Frontmatter;
  content: string;
};

type Kind = "blog" | "projects";

export function getEntries(kind: Kind): Entry[] {
  const dir = path.join(contentRoot, kind);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        meta: data as Frontmatter,
        content,
      };
    })
    .filter((entry) => !entry.meta.draft)
    .sort((a, b) => (b.meta.date ?? "").localeCompare(a.meta.date ?? ""));
}

export function getEntry(kind: Kind, slug: string): Entry | null {
  return getEntries(kind).find((entry) => entry.slug === slug) ?? null;
}
