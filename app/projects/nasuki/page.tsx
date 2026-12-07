import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { NasukiLiveDemo } from "@/components/projects/nasuki-live-demo";
import { createMetadata } from "@/lib/metadata";
import { FadeIn } from "@/components/ui/motion-primitives";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "NASUKI — Offline AI Mobile App",
  description:
    "NASUKI is an offline-first AI mobile app exploring on-device LLM inference via llama.rn and llama.cpp. Your AI. Your device. Your conversations.",
  path: "/projects/nasuki",
});

/* ─── Architecture diagram data ─── */
const ARCH_LAYERS = [
  {
    label: "UI Layer",
    value: "React Native + Expo Router · TypeScript",
    accent: "#4F86E6",
  },
  {
    label: "Inference Runtime",
    value: "llama.rn (llama.cpp C++ bindings) · GGUF native",
    accent: "#E24A4A",
  },
  {
    label: "Model Storage",
    value: "Device filesystem · GGUF 4-bit quantised weights",
    accent: "#B57BE0",
  },
  {
    label: "Conversation DB",
    value: "expo-sqlite · Persistent message + history tables",
    accent: "#57D39A",
  },
  {
    label: "Document RAG",
    value: "Local vector store · On-device embedding · PDF chunking",
    accent: "#E2A64A",
  },
];

const ENGINEERING_CHALLENGES = [
  {
    number: "01",
    title: "Mobile RAM pressure & OOM",
    status: "solved",
    body: "GGUF models are loaded via mmap to avoid duplicating weight buffers in RAM. Memory warnings are intercepted and inference is gracefully paused before iOS/Android terminates the process.",
  },
  {
    number: "02",
    title: "Streaming tokens over the React Native bridge",
    status: "solved",
    body: "llama.rn exposes a native streaming callback. Each token fires an event across the JS bridge and is appended to the chat bubble in real time, keeping the UI responsive without blocking the main thread.",
  },
  {
    number: "03",
    title: "Model download reliability on mobile networks",
    status: "ongoing",
    body: "Large GGUF files (1–3 GB) are interrupted by cellular drops and app backgrounding. A resumable download queue with integrity verification is planned for a later phase.",
  },
  {
    number: "04",
    title: "Context window management",
    status: "ongoing",
    body: "Long conversations overflow the 2048-token context window. Sliding window summarisation and conversation pruning strategies are being evaluated.",
  },
  {
    number: "05",
    title: "Local document retrieval (RAG)",
    status: "in-progress",
    body: "Documents are chunked, embedded using a lightweight on-device model, and stored in an SQLite vector table. Retrieval and re-ranking are performed locally without any network calls.",
  },
];

const ROADMAP = [
  { label: "Resumable model download with integrity check", status: "planned" },
  { label: "Sliding-window context summarisation", status: "planned" },
  { label: "Improved offline RAG with local re-ranking", status: "in-progress" },
  { label: "Device diagnostics — RAM, storage, NPU capability", status: "planned" },
  { label: "Background model pre-loading on device charge", status: "planned" },
];

const STATUS_COLORS: Record<string, string> = {
  solved: "text-emerald-500 border-emerald-500/20 bg-emerald-500/8",
  "in-progress": "text-amber-500 border-amber-500/20 bg-amber-500/8",
  ongoing: "text-blue-500 border-blue-500/20 bg-blue-500/8",
  planned: "text-foreground/50 border-foreground/10 bg-foreground/3",
};

const STATUS_LABELS: Record<string, string> = {
  solved: "Solved",
  "in-progress": "In Progress",
  ongoing: "Ongoing",
  planned: "Planned",
};

export default function NasukiProjectPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <article className="mx-auto w-full max-w-275 px-6 pt-36 pb-20 sm:px-10 sm:pt-44">

        {/* Back link */}
        <Link
          href="/projects"
          className="focus-ring mb-10 inline-flex items-center gap-2 text-sm font-medium text-foreground/65 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All projects
        </Link>

        {/* ── Hero ── */}
        <FadeIn>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:gap-16">

            {/* Left: Title + description + CTAs */}
            <div>
              <p className="mb-4 font-mono text-xs font-semibold tracking-widest uppercase text-red-500 dark:text-red-400">
                AI ENGINEERING / MOBILE AI
              </p>

              <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[1.03] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                NASUKI
              </h1>

              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground/65 sm:text-2xl">
                Exploring a different way to experience AI — bringing language models
                closer to the user with an offline-first mobile experience.
              </p>

              <p className="mt-4 max-w-xl font-mono text-sm italic text-foreground/50">
                &ldquo;Your AI. Your device. Your conversations.&rdquo;
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#demo"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                  Try Live Demo
                </a>
                <a
                  href="#case-study"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-foreground/12 px-4 py-2.5 text-sm font-medium text-foreground hover:bg-foreground/5 transition-colors"
                >
                  Explore the project
                </a>
              </div>
            </div>

            {/* Right: Metadata panel */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-foreground/10 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Role</dt>
                <dd className="mt-2 text-sm font-medium">AI App Developer</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Category</dt>
                <dd className="mt-2 text-sm font-medium">On-device AI / Mobile</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Status</dt>
                <dd className="mt-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/8 px-2.5 py-0.5 text-xs font-mono font-medium text-amber-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                    Active development
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Year</dt>
                <dd className="mt-2 text-sm font-medium">2026</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {["React Native", "Expo", "TypeScript", "llama.rn / llama.cpp", "SQLite", "GGUF"].map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-foreground/6 px-2.5 py-1 text-xs text-foreground/70"
                    >
                      {tool}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          {/* Hero Cover Visual */}
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/3 sm:mt-18" style={{ aspectRatio: "16/10" }}>
            <Image
              src="/nasuki/nasuki-cover.svg"
              alt="NASUKI — offline-first AI mobile app with on-device LLM inference"
              fill
              priority
              sizes="(min-width: 1280px) 1100px, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        {/* ── Live Demo ── */}
        <NasukiLiveDemo />

        {/* ── Case Study ── */}
        <section id="case-study" className="mt-4 scroll-mt-24 space-y-24 border-t border-foreground/10 pt-20">

          {/* 01 — The Challenge */}
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400">
                  01 / THE CHALLENGE
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  AI should not always depend on the cloud.
                </h2>
              </div>
              <div className="space-y-4 text-[17px] leading-[1.75] text-foreground/75 md:col-span-8">
                <p>
                  Most AI experiences require persistent network access, remote GPU capacity, and data
                  transmission to third-party servers. This creates hard dependencies on connectivity,
                  introduces latency, and puts user conversations in the hands of infrastructure operators.
                </p>
                <p>
                  NASUKI explores a different path: running language model inference directly on the
                  mobile device using 4-bit quantised GGUF weights and the llama.cpp runtime. The goal
                  is to understand what is genuinely possible today — and what constraints shape the
                  engineering decisions required to make it work within mobile hardware limits.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 02 — Architecture */}
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400">
                  02 / THE APPROACH
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  Bringing the model closer to the user.
                </h2>
              </div>
              <div className="md:col-span-8">
                <p className="text-[17px] leading-[1.75] text-foreground/75">
                  The architecture follows a strict local-first principle. Every component operates
                  on-device — no API keys, no cloud inference fallback, no telemetry.
                </p>

                {/* Architecture Diagram */}
                <div className="mt-8 space-y-2.5">
                  {ARCH_LAYERS.map((layer, i) => (
                    <div
                      key={layer.label}
                      className="flex items-center gap-4 rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3.5 dark:bg-foreground/3"
                    >
                      <div
                        className="shrink-0 font-mono text-[11px] font-bold tracking-widest"
                        style={{ color: layer.accent }}
                      >
                        L{i + 1}
                      </div>
                      <div className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-1 sm:flex-nowrap">
                        <span className="w-36 shrink-0 text-xs font-semibold text-foreground/60">
                          {layer.label}
                        </span>
                        <span className="text-sm text-foreground/90">{layer.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* 03 — Engineering Challenges */}
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400">
                  03 / ENGINEERING CHALLENGES
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  The constraints that shape every decision.
                </h2>
              </div>
              <div className="md:col-span-8">
                <div className="divide-y divide-foreground/8 border-y border-foreground/10">
                  {ENGINEERING_CHALLENGES.map((ch) => (
                    <div key={ch.number} className="py-5">
                      <div className="flex flex-wrap items-start gap-3">
                        <span className="font-mono text-xs font-bold text-foreground/30">
                          {ch.number}
                        </span>
                        <h3 className="flex-1 text-sm font-semibold text-foreground">
                          {ch.title}
                        </h3>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-medium ${STATUS_COLORS[ch.status]}`}
                        >
                          {STATUS_LABELS[ch.status]}
                        </span>
                      </div>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-foreground/65">
                        {ch.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* 04 — Technical Implementation */}
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400">
                  04 / IMPLEMENTATION
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  A clean technical breakdown.
                </h2>
              </div>
              <div className="md:col-span-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      area: "Frontend & Navigation",
                      detail: "Expo Router file-based navigation. React Native + TypeScript. Custom design token system with light/dark theme support via useTheme().",
                    },
                    {
                      area: "Local Inference",
                      detail: "llama.rn wraps llama.cpp native bindings. GGUF weights are mapped via mmap. Token streaming is exposed as a native event callback to the JS thread.",
                    },
                    {
                      area: "Storage Layer",
                      detail: "expo-sqlite manages conversation history, message tables, and model metadata. Documents are stored as chunked plaintext with vector embeddings in dedicated tables.",
                    },
                    {
                      area: "Model Management",
                      detail: "Models are stored in the app's document directory. Model card metadata (RAM requirements, quantisation, context length) is tracked per installed model.",
                    },
                    {
                      area: "Inference POC",
                      detail: "local-inference-poc.ts provides a zero-dependency adapter for the llama.rn runtime — isolated from the main chat service to safely test native bindings.",
                    },
                    {
                      area: "Performance",
                      detail: "Observed ~14–16 tok/s at Q4_K_M quantisation on a mid-range Android device. Context is capped at 2048 tokens pending a sliding-window implementation.",
                    },
                  ].map((item) => (
                    <div
                      key={item.area}
                      className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4 dark:bg-foreground/3"
                    >
                      <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-red-500 dark:text-red-400">
                        {item.area}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* 05 — What I'm Building Toward */}
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400">
                  05 / WHAT I&apos;M BUILDING TOWARD
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  Current state and next moves.
                </h2>
              </div>
              <div className="space-y-4 text-[17px] leading-[1.75] text-foreground/75 md:col-span-8">
                <p>
                  NASUKI is an active engineering project. The core inference pipeline is functional —
                  4-bit quantised models load, generate tokens, and persist conversations locally via
                  SQLite. The interactive web preview above reproduces the full UI architecture from
                  the React Native codebase.
                </p>
                <p>
                  The goal is not a perfect app on day one. It is to deeply understand what local
                  model execution feels like in practice, where the engineering bottlenecks are, and
                  what an offline-first AI product architecture actually requires.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 06 — Roadmap */}
          <FadeIn>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-red-500 dark:text-red-400">
                  06 / WHAT COMES NEXT
                </span>
                <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  The planned roadmap.
                </h2>
              </div>
              <div className="md:col-span-8">
                <ul className="divide-y divide-foreground/8 border-y border-foreground/10">
                  {ROADMAP.map((item) => (
                    <li key={item.label} className="flex items-center gap-4 py-4">
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-medium ${STATUS_COLORS[item.status]}`}
                      >
                        {STATUS_LABELS[item.status]}
                      </span>
                      <span className="text-sm text-foreground/80">{item.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* Bottom navigation */}
        <div className="mt-20 flex items-center justify-between border-t border-foreground/10 pt-8">
          <Link
            href="/projects"
            className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-foreground/65 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>
          <a
            href="#demo"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            Try the demo
          </a>
        </div>

      </article>
    </main>
  );
}
