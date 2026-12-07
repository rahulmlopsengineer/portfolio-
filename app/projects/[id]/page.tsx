import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/project-data";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

type ProjectPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams(): { id: string }[] {
  return projects
    .filter(({ id }) => id !== "resumeai")
    .map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  return createMetadata({ title: project.iconLabel, description: project.description, path: `/projects/${id}` });
}

export default async function ProjectDetailPage({ params }: ProjectPageProps): Promise<ReactNode> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-275 px-6 pt-36 pb-20 sm:px-10 sm:pt-44">
        <Link href="/projects" className="focus-ring mb-10 inline-flex items-center gap-2 text-sm font-medium text-foreground/65 transition-colors hover:text-foreground">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All projects
        </Link>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-medium tracking-wide text-foreground/55">{project.role} · {project.year}</p>
            <h1 className="max-w-4xl text-balance font-serif text-4xl font-medium leading-[1.03] tracking-tight text-foreground sm:text-5xl lg:text-6xl">{project.iconLabel}</h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground/65 sm:text-2xl">{project.overview}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background"><ExternalLink className="h-4 w-4" /> Live project</a> : null}
              {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 rounded-xl border border-foreground/12 px-4 py-2.5 text-sm font-medium hover:bg-foreground/5"><Github className="h-4 w-4" /> GitHub</a> : null}
              {!project.liveUrl && !project.githubUrl ? <p className="rounded-xl border border-foreground/10 px-4 py-2.5 text-sm text-foreground/55">Private project — links available on request.</p> : null}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-foreground/10 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div><dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Role</dt><dd className="mt-2 text-sm font-medium">{project.role}</dd></div>
            <div><dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Duration</dt><dd className="mt-2 text-sm font-medium">{project.duration}</dd></div>
            <div className="col-span-2"><dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Tools</dt><dd className="mt-2 flex flex-wrap gap-2">{project.stack.map((tool) => <span key={tool} className="rounded-full bg-foreground/6 px-2.5 py-1 text-xs text-foreground/70">{tool}</span>)}</dd></div>
          </dl>
        </div>
        <div className="relative mt-14 aspect-[16/10] overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5 sm:mt-18">
          <Image src={project.image} alt={project.imageAlt} fill priority sizes="(min-width: 1280px) 1100px, 100vw" className="object-cover" />
        </div>
        <div className="mt-16 grid gap-12 border-t border-foreground/10 pt-12 md:grid-cols-3">
          <section><h2 className="text-sm font-medium">The challenge</h2><p className="mt-3 leading-relaxed text-foreground/65">{project.challenge}</p></section>
          <section><h2 className="text-sm font-medium">The outcome</h2><p className="mt-3 leading-relaxed text-foreground/65">{project.outcome}</p></section>
          <section><h2 className="text-sm font-medium">What I did</h2><ul className="mt-3 space-y-2 text-foreground/65">{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </div>
      </article>
    </main>
  );
}
