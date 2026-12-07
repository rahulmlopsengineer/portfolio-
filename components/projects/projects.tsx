"use client";

import {
  ArrowRight,
  Bot,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  Layers,
  LineChart,
  Sparkles,
  Wand2,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";
import { projects, isValidHttpsUrl } from "@/lib/project-data";

/**
 * Project imagery below is mockup-only. All visuals are sourced from
 * Dribbble and credit belongs to the original creators on dribbble.com.
 * Replace these with your own work before shipping.
 */

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  compass: Compass,
  chart: LineChart,
  wand: Wand2,
  layers: Layers,
  bot: Bot,
  cpu: Cpu,
  code: Code2,
};

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? projects.slice(0, 4) : projects;

  return (
    <section id="projects" className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col gap-5 pt-10 pb-8 sm:pt-16 sm:pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 font-mono text-xs tracking-[0.18em] text-foreground/50 uppercase">Selected work</p>
              <h2 className="text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.07em] text-foreground">Projects in focus</h2>
            </div>
            <p className="max-w-[34ch] text-base leading-relaxed text-foreground/60 sm:text-lg">
              A selection of AI experiments and products built with curiosity, care, and practical engineering.
            </p>
          </FadeIn>
        ) : null}

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-9">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}): ReactNode {
  const Icon = iconMap[project.icon] ?? Sparkles;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="min-w-0"
    >
      <Link href={`/projects/${project.id}`} className="project-card flex flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5 focus-ring">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
            <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {project.iconLabel}
          </span>
        </header>

        <div
          className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
          style={{ aspectRatio: project.imageRatio }}
        >
          <div className="project-card__image-inner">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 px-1 pb-2">
          <p className="text-[12px] tracking-tight text-foreground/50">
            {project.meta}
          </p>
          {isValidHttpsUrl(project.liveUrl) ? (
            <span
              role="link"
              tabIndex={0}
              aria-label={`Open live deployment for ${project.iconLabel} in a new tab`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(project.liveUrl, "_blank", "noopener,noreferrer");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(project.liveUrl, "_blank", "noopener,noreferrer");
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-500 transition-colors hover:bg-sky-500/20 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-400 dark:hover:bg-sky-400/20"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          ) : null}
        </div>
      </Link>
    </FadeIn>
  );
}
