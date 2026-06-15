import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { AttachmentViewer } from "@/components/AttachmentViewer";
import { getEntries, getEntry } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getEntries("projects").map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getEntry("projects", slug);
  if (!project) return {};
  return { title: project.meta.title, description: project.meta.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getEntry("projects", slug);
  if (!project) notFound();

  return (
    <article className="pt-6">
      <header>
        <span className="text-sm text-muted">{project.meta.period}</span>
        <h1 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight">
          {project.meta.title}
        </h1>
        {project.meta.links && project.meta.links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-4">
            {project.meta.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm underline underline-offset-4 hover:text-muted"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
      </header>
      <div className="prose prose-stone mt-10 max-w-none dark:prose-invert">
        <MDXRemote source={project.content} />
      </div>
      {project.meta.attachment && (
        <AttachmentViewer attachment={project.meta.attachment} />
      )}
    </article>
  );
}
