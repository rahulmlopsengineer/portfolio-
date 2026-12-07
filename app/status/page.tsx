import Link from "next/link";
import { ArrowUpRight, Check, CircleDashed, Clock3, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { createMetadata } from "@/lib/metadata";
import { isValidHttpsUrl, projects, type Project } from "@/lib/project-data";

export const metadata: Metadata = createMetadata({
  title: "Project Status",
  description: "Deployment and development status for Rahul’s portfolio projects.",
  path: "/status",
});

type ProjectState = "Deployed" | "In progress" | "Pending";

const activeProjects = new Set(["resumeai", "nasuki"]);

function getProjectState(project: Project): ProjectState {
  if (isValidHttpsUrl(project.liveUrl)) return "Deployed";
  if (activeProjects.has(project.id)) return "In progress";
  return "Pending";
}

const stateStyles: Record<ProjectState, string> = {
  Deployed: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "In progress": "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Pending: "border-foreground/10 bg-foreground/[0.04] text-foreground/65",
};

const stateIcons: Record<ProjectState, ReactNode> = {
  Deployed: <Check className="h-3.5 w-3.5" aria-hidden="true" />,
  "In progress": <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />,
  Pending: <CircleDashed className="h-3.5 w-3.5" aria-hidden="true" />,
};

const groups: { state: ProjectState; title: string; description: string }[] = [
  { state: "Deployed", title: "Live now", description: "Projects with a public deployment link." },
  { state: "In progress", title: "In progress", description: "Projects currently being built and refined." },
  { state: "Pending", title: "Pending deployment", description: "Portfolio projects without a live deployment link listed." },
];

export default function ProjectStatusPage(): ReactNode {
  const counts = projects.reduce<Record<ProjectState, number>>(
    (total, project) => {
      total[getProjectState(project)] += 1;
      return total;
    },
    { Deployed: 0, "In progress": 0, Pending: 0 },
  );

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-[1600px] px-6 pt-28 pb-10 sm:px-10 sm:pt-36 lg:px-14">
        <p className="mb-4 font-mono text-xs tracking-[0.18em] text-foreground/50 uppercase">Project dashboard</p>
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end">
          <div>
            <h1 className="max-w-[12ch] text-[clamp(3rem,8vw,7rem)] leading-[0.94] font-medium tracking-[-0.07em] text-foreground">
              Where each project stands.
            </h1>
          </div>
          <p className="max-w-[42ch] text-base leading-relaxed text-foreground/65 md:ml-auto sm:text-lg">
            A clear view of what’s live, what’s being built, and what’s still waiting for a public deployment.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {groups.map(({ state, title }) => (
            <div key={state} className="about-glass-panel rounded-3xl border border-white/80 bg-white/50 p-5 shadow-[0_16px_40px_-28px_rgba(30,35,45,0.3)] backdrop-blur-xl dark:border-white/15 dark:bg-white/[0.06] dark:shadow-black/30 sm:p-6">
              <p className="text-sm text-foreground/60">{title}</p>
              <p className="mt-2 text-4xl font-medium tracking-tight text-foreground">{String(counts[state]).padStart(2, "0")}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-14 px-6 pb-24 sm:px-10 lg:px-14">
        {groups.map(({ state, title, description }) => {
          const entries = projects.filter((project) => getProjectState(project) === state);
          if (entries.length === 0) return null;

          return (
            <section key={state} aria-labelledby={`status-${state.replaceAll(" ", "-").toLowerCase()}`}>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h2 id={`status-${state.replaceAll(" ", "-").toLowerCase()}`} className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">{title}</h2>
                  <p className="mt-1 text-sm text-foreground/55">{description}</p>
                </div>
                <span className="font-mono text-xs tracking-wider text-foreground/45">{String(entries.length).padStart(2, "0")} PROJECT{entries.length === 1 ? "" : "S"}</span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {entries.map((project) => {
                  const live = isValidHttpsUrl(project.liveUrl);
                  const projectHref = `/projects/${project.id}`;

                  return (
                    <article key={project.id} className="about-glass-panel group rounded-3xl border border-white/80 bg-white/50 p-6 shadow-[0_16px_40px_-28px_rgba(30,35,45,0.3)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-28px_rgba(30,35,45,0.38)] dark:border-white/15 dark:bg-white/[0.06] dark:shadow-black/30 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[11px] tracking-[0.16em] text-foreground/45 uppercase">{project.role} · {project.year}</p>
                          <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground">{project.iconLabel}</h3>
                        </div>
                        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium ${stateStyles[state]}`}>
                          {stateIcons[state]}
                          {state}
                        </span>
                      </div>
                      <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-foreground/65 sm:text-base">{project.description}</p>
                      {state === "Pending" ? (
                        <p className="mt-3 text-xs text-foreground/45">No public deployment link is listed yet.</p>
                      ) : null}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.stack.slice(0, 4).map((item) => (
                          <span key={item} className="rounded-full border border-foreground/10 bg-foreground/[0.03] px-2.5 py-1 text-xs text-foreground/60">{item}</span>
                        ))}
                      </div>
                      <div className="mt-7 border-t border-foreground/10 pt-4">
                        {live ? (
                          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-foreground/60">
                            Open live project <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link href={projectHref} className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-foreground/60">
                            View project details <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
        <p className="max-w-[72ch] text-xs leading-relaxed text-foreground/45">
          “Deployed” is based on a public HTTPS link configured in the portfolio. “Pending” means no public deployment link is currently listed; it does not imply a release date.
        </p>
      </div>
    </main>
  );
}
