import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleDashed,
  Clock3,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "ResumeAI — In Development",
  description:
    "A case study for ResumeAI, an AI-assisted resume intelligence platform for evidence-led recruiter review. In development.",
  path: "/projects/resumeai",
});

type FeatureStatus = "implemented" | "development" | "planned";

const FEATURES: { name: string; detail: string; status: FeatureStatus }[] = [
  {
    name: "Resume upload and extraction",
    detail:
      "PDF/DOCX intake, background parsing, cleaning, and persisted extraction",
    status: "implemented",
  },
  {
    name: "Job requirement management",
    detail:
      "Structured required/preferred criteria, weights, and taxonomy status",
    status: "implemented",
  },
  {
    name: "Job-specific resume matching",
    detail:
      "Job-scoped matching with separate lexical and skill-coverage signals",
    status: "implemented",
  },
  {
    name: "TF-IDF similarity analysis",
    detail: "scikit-learn TF-IDF with cosine similarity",
    status: "implemented",
  },
  {
    name: "Weighted skill mention coverage",
    detail: "Required and preferred skill mentions are measured separately",
    status: "implemented",
  },
  {
    name: "Requirement-level evidence",
    detail:
      "Resume passages with page numbers and text offsets where available",
    status: "implemented",
  },
  {
    name: "Versioned analysis records",
    detail: "Algorithm, library, vectorizer, and input-fingerprint metadata",
    status: "implemented",
  },
  {
    name: "Recruiter dashboard",
    detail:
      "Job, batch, analysis, candidate evidence, and review screens are integrated; product refinement continues",
    status: "development",
  },
  {
    name: "Candidate shortlisting workflow",
    detail: "Manual recruiter status changes; no automatic shortlisting",
    status: "implemented",
  },
  {
    name: "CSV export",
    detail: "Candidate review data export, without resume text",
    status: "implemented",
  },
  {
    name: "Offline evaluation harness",
    detail:
      "Synthetic benchmark is implemented; labels are provisional and independent validation remains outstanding",
    status: "development",
  },
];

const PHASES: {
  number: string;
  title: string;
  description: string;
  status: FeatureStatus;
}[] = [
  {
    number: "01–03",
    title: "Backend foundation and matching",
    description:
      "Database-backed ingestion, PDF/DOCX parsing, TF-IDF matching, skill mention coverage, and evidence records are implemented.",
    status: "implemented",
  },
  {
    number: "04",
    title: "Recruiter dashboard integration",
    description:
      "A Next.js dashboard is integrated with job, batch, candidate, matching, review-status, notes, and export APIs; overall product refinement continues.",
    status: "development",
  },
  {
    number: "05",
    title: "Evaluation and validation",
    description:
      "A synthetic-only evaluation harness is implemented. Its annotations are provisional; independent human review and real-world validation remain outstanding.",
    status: "development",
  },
  {
    number: "06",
    title: "Production readiness",
    description:
      "Security and deployment foundations are in place, but account-level authorization, hosted deployment, and production validation are not complete.",
    status: "development",
  },
];

const PRINCIPLES = [
  {
    title: "No automatic rejection",
    body: "ResumeAI is intended to support review, not make hiring or shortlisting decisions.",
  },
  {
    title: "No hiring probability",
    body: "The product does not claim to predict a candidate’s likelihood of being hired.",
  },
  {
    title: "No hidden composite score",
    body: "Requirement-level comparisons should stay inspectable instead of collapsing into an opaque ranking.",
  },
  {
    title: "Protected attributes stay out",
    body: "Sensitive resume lines and protected-attribute requirements are excluded from matching features by the backend implementation.",
  },
  {
    title: "Evidence is not proficiency",
    body: "A resume mention is a prompt for review, not proof that a candidate has a skill.",
  },
  {
    title: "Absence is not a negative",
    body: "Missing resume evidence does not establish that someone lacks a capability.",
  },
  {
    title: "Human decisions stay human",
    body: "Recruiters make review and shortlist decisions. Unsupported requirements are marked not evaluable rather than treated as misses.",
  },
];

const ROADMAP = [
  "Improve semantic matching while retaining inspectable evidence.",
  "Expand and maintain a more comprehensive skills taxonomy.",
  "Develop more capable, evidence-grounded resume evaluation.",
  "Explore recruiter analytics and production-ready infrastructure.",
];

const STATUS_STYLE: Record<FeatureStatus, string> = {
  implemented:
    "border-emerald-500/20 bg-emerald-500/8 text-emerald-700 dark:text-emerald-300",
  development:
    "border-amber-500/25 bg-amber-500/8 text-amber-600 dark:text-amber-300",
  planned: "border-foreground/10 bg-foreground/[0.035] text-foreground/55",
};

const STATUS_LABEL: Record<FeatureStatus, string> = {
  implemented: "Implemented",
  development: "In development",
  planned: "Planned",
};

function StatusBadge({ status }: { status: FeatureStatus }): ReactNode {
  const Icon =
    status === "implemented"
      ? Check
      : status === "development"
        ? Clock3
        : CircleDashed;

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${STATUS_STYLE[status]}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {STATUS_LABEL[status]}
    </span>
  );
}

function SectionHeading({
  index,
  label,
  title,
  description,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
}): ReactNode {
  return (
    <div className="md:col-span-4">
      <p className="text-foreground/45 font-mono text-[11px] font-medium tracking-[0.15em]">
        {index} / {label}
      </p>
      <h2 className="text-foreground mt-3 max-w-sm font-serif text-2xl leading-tight font-medium tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="text-foreground/55 mt-3 max-w-sm text-sm leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function ResumeAIPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-275 px-6 pt-36 pb-24 sm:px-10 sm:pt-44">
        <Link
          href="/projects"
          className="focus-ring text-foreground/60 hover:text-foreground mb-10 inline-flex items-center gap-2 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        <FadeIn>
          <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
            <div className="max-w-4xl">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/8 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-amber-600 dark:text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  IN DEVELOPMENT
                </span>
                <span className="text-foreground/40 font-mono text-[10px] tracking-[0.12em]">
                  PRODUCT CASE STUDY · 2026
                </span>
              </div>
              <h1 className="text-foreground font-serif text-5xl leading-[0.98] font-medium tracking-tight sm:text-6xl lg:text-7xl">
                ResumeAI
              </h1>
              <p className="text-foreground/65 mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl">
                AI-powered resume intelligence for evidence-led recruiter
                review. A decision-support platform in active development.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#case-study"
                  className="focus-ring group bg-foreground text-background hover:bg-foreground/90 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
                >
                  Explore the case study
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <dl className="border-foreground/10 grid grid-cols-2 gap-x-5 gap-y-5 border-t pt-6 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <dt className="text-foreground/40 font-mono text-[10px] tracking-[0.13em] uppercase">
                  Focus
                </dt>
                <dd className="text-foreground/85 mt-1.5 text-sm font-medium">
                  Hiring workflow · AI decision support
                </dd>
              </div>
              <div>
                <dt className="text-foreground/40 font-mono text-[10px] tracking-[0.13em] uppercase">
                  Status
                </dt>
                <dd className="text-foreground/85 mt-1.5 text-sm font-medium">
                  Active development
                </dd>
              </div>
            </dl>
          </header>

          <figure className="border-foreground/10 mt-12 overflow-hidden rounded-3xl border bg-[#09090B] shadow-[0_24px_80px_-48px_rgba(0,0,0,0.65)] sm:mt-16">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/resumeai/resumeai-preview.svg"
                alt="Conceptual ResumeAI workspace preview. This static mockup is labeled as a concept, not a live product."
                fill
                priority
                sizes="(min-width: 1280px) 1100px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="flex flex-col gap-1 border-t border-white/8 px-4 py-3 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <span className="font-mono tracking-[0.1em] text-violet-200/75">
                CONCEPT PREVIEW · NOT A LIVE PRODUCT
              </span>
              <span>
                Static visualization; no candidate data or working controls.
              </span>
            </figcaption>
          </figure>
        </FadeIn>

        <section
          id="case-study"
          className="border-foreground/10 mt-16 grid gap-10 border-y py-10 md:grid-cols-3 md:gap-8 md:py-12"
        >
          <div>
            <p className="text-foreground/40 font-mono text-[10px] tracking-[0.15em]">
              01 / THE CHALLENGE
            </p>
            <h2 className="text-foreground mt-3 text-base font-semibold tracking-tight">
              Make screening easier to inspect.
            </h2>
            <p className="text-foreground/65 mt-3 text-sm leading-relaxed">
              Recruiters often review large volumes of resumes against different
              job requirements. Manual screening can be time-consuming,
              inconsistent, and difficult to audit.
            </p>
          </div>
          <div>
            <p className="text-foreground/40 font-mono text-[10px] tracking-[0.15em]">
              02 / THE OUTCOME
            </p>
            <h2 className="text-foreground mt-3 text-base font-semibold tracking-tight">
              Keep evidence close to the decision.
            </h2>
            <p className="text-foreground/65 mt-3 text-sm leading-relaxed">
              ResumeAI aims to organize resumes, compare job-specific
              requirements, and surface supporting evidence. It is decision
              support; recruiters retain control of shortlisting decisions.
            </p>
          </div>
          <div>
            <p className="text-foreground/40 font-mono text-[10px] tracking-[0.15em]">
              03 / WHAT I BUILT
            </p>
            <h2 className="text-foreground mt-3 text-base font-semibold tracking-tight">
              A matching foundation, with the product in progress.
            </h2>
            <p className="text-foreground/65 mt-3 text-sm leading-relaxed">
              I built a FastAPI backend for PDF/DOCX ingestion and extraction,
              plus a job-specific matching engine using TF-IDF cosine similarity
              and weighted required/preferred skill mention coverage. Analysis
              runs retain version metadata and evidence passages with page and
              offset locations. The recruiter dashboard is integrated and
              continues to evolve.
            </p>
          </div>
        </section>

        <div className="mt-20 space-y-24 sm:mt-24 sm:space-y-28">
          <section className="grid gap-8 md:grid-cols-12 md:gap-12">
            <SectionHeading
              index="01"
              label="ABOUT RESUMEAI"
              title="A clearer way to review job-specific evidence."
            />
            <div className="text-foreground/70 space-y-4 text-[15px] leading-[1.8] md:col-span-8 md:text-base">
              <p>
                ResumeAI is an AI-assisted resume intelligence platform being
                developed to help recruiters review candidate materials against
                structured role requirements. The intended workflow brings
                resume processing, requirement-level comparison, and supporting
                evidence into one review surface.
              </p>
              <p>
                The product is in development. The preview above is a static
                concept, and this page does not represent a live application.
              </p>
            </div>
          </section>

          <section className="grid gap-8 md:grid-cols-12 md:gap-12">
            <SectionHeading
              index="02"
              label="CORE FEATURES"
              title="Progress, stated carefully."
              description="Feature states below are checked against the current backend and frontend source. The overall product remains in development."
            />
            <div className="md:col-span-8">
              <ul className="divide-foreground/8 border-foreground/10 divide-y border-y">
                {FEATURES.map((feature) => (
                  <li
                    key={feature.name}
                    className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div>
                      <h3 className="text-foreground/90 text-sm font-medium">
                        {feature.name}
                      </h3>
                      <p className="text-foreground/50 mt-1 text-xs leading-relaxed">
                        {feature.detail}
                      </p>
                    </div>
                    <StatusBadge status={feature.status} />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid gap-8 md:grid-cols-12 md:gap-12">
            <SectionHeading
              index="03"
              label="TECHNICAL ARCHITECTURE"
              title="A traceable path from input to review."
              description="The local development architecture uses a database-backed worker and persists versioned analysis and evidence for recruiter review."
            />
            <div className="md:col-span-8">
              <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  "PDF/DOCX upload and structured job requirements",
                  "FastAPI intake, SQL task queue, and document extraction",
                  "TF-IDF similarity and weighted skill-mention coverage",
                  "Versioned analysis with requirement-level evidence",
                  "Next.js recruiter review and manual shortlisting",
                ].map((step, index) => (
                  <li
                    key={step}
                    className="border-foreground/10 bg-foreground/[0.02] rounded-2xl border p-4"
                  >
                    <span className="font-mono text-[10px] tracking-widest text-violet-500 dark:text-violet-300">
                      STEP 0{index + 1}
                    </span>
                    <p className="text-foreground/85 mt-3 text-sm leading-snug font-medium">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="border-foreground/10 rounded-2xl border p-5">
                  <p className="text-foreground/45 font-mono text-[10px] tracking-[0.12em]">
                    BACKEND STACK · VERIFIED
                  </p>
                  <p className="text-foreground/75 mt-3 text-sm leading-relaxed">
                    Python · FastAPI · SQLAlchemy · Alembic · scikit-learn
                  </p>
                  <p className="text-foreground/45 mt-2 text-xs leading-relaxed">
                    SQLite is the default local-development database; PostgreSQL
                    support is configured for deployment.
                  </p>
                </div>
                <div className="border-foreground/10 rounded-2xl border p-5">
                  <p className="text-foreground/45 font-mono text-[10px] tracking-[0.12em]">
                    RESUMEAI FRONTEND · VERIFIED
                  </p>
                  <p className="text-foreground/75 mt-3 text-sm leading-relaxed">
                    Next.js · React · TypeScript · Tailwind CSS
                  </p>
                  <p className="text-foreground/45 mt-2 text-xs leading-relaxed">
                    These technologies power the ResumeAI recruiter dashboard,
                    which remains under active development.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-8 md:grid-cols-12 md:gap-12">
            <SectionHeading
              index="04"
              label="RESPONSIBLE AI"
              title="Decision support, with limits made visible."
              description="The product should help people inspect evidence, not turn incomplete resume data into definitive judgments."
            />
            <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-8">
              {PRINCIPLES.map((principle) => (
                <li
                  key={principle.title}
                  className="border-foreground/10 border-t py-5"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck
                      className="h-4 w-4 text-violet-500 dark:text-violet-300"
                      aria-hidden="true"
                    />
                    <h3 className="text-foreground/90 text-sm font-semibold">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-foreground/60 mt-2 pl-6 text-sm leading-relaxed">
                    {principle.body}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid gap-8 md:grid-cols-12 md:gap-12">
            <SectionHeading
              index="05"
              label="DEVELOPMENT PROGRESS"
              title="A phased path to a responsible review tool."
              description="No progress percentages are shown; none were supplied."
            />
            <ol className="divide-foreground/8 border-foreground/10 divide-y border-y md:col-span-8">
              {PHASES.map((phase) => (
                <li
                  key={phase.number}
                  className="grid gap-3 py-5 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:items-start sm:gap-5"
                >
                  <span className="text-foreground/35 font-mono text-xs tracking-widest">
                    {phase.number}
                  </span>
                  <div>
                    <h3 className="text-foreground/90 text-sm font-semibold">
                      {phase.title}
                    </h3>
                    <p className="text-foreground/55 mt-1.5 text-sm leading-relaxed">
                      {phase.description}
                    </p>
                  </div>
                  <StatusBadge status={phase.status} />
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-8 md:grid-cols-12 md:gap-12">
            <SectionHeading
              index="06"
              label="FUTURE ROADMAP"
              title="Possibilities, not current features."
            />
            <ul className="divide-foreground/8 border-foreground/10 divide-y border-y md:col-span-8">
              {ROADMAP.map((item) => (
                <li
                  key={item}
                  className="text-foreground/70 flex items-start gap-3 py-4 text-sm leading-relaxed"
                >
                  <CircleDashed
                    className="text-foreground/35 mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="border-foreground/10 mt-20 flex flex-col gap-5 border-t pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground/45 max-w-2xl text-xs leading-relaxed">
            ResumeAI remains in development and is not a production service. The
            preview is conceptual; backend features listed above are implemented
            in the current source, while independent evaluation and production
            deployment remain incomplete.
          </p>
          <Link
            href="/projects"
            className="focus-ring text-foreground/65 hover:text-foreground inline-flex shrink-0 items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>
        </div>
      </article>
    </main>
  );
}
