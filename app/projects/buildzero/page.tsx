import { ArrowLeft, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BuildZeroLiveDemo } from "@/components/projects/buildzero-live-demo";
import { createMetadata } from "@/lib/metadata";
import { FadeIn } from "@/components/ui/motion-primitives";
import { BUILDZERO_DEPLOYMENT_URL, isValidHttpsUrl } from "@/lib/project-data";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "BUILDZERO — AI-Powered Cloud Development (Polaris IDE)",
  description:
    "BUILDZERO is an AI-powered in-browser cloud development environment (Polaris IDE) running on WebContainers, featuring real-time code generation, Monaco editor, and instant live preview.",
  path: "/projects/buildzero",
});

/* ─── Architecture diagram data ─── */
const ARCH_LAYERS = [
  {
    label: "AI Synthesis Engine",
    value: "Natural language prompt decomposition · Multi-file project planner · AST validation",
    accent: "#38bdf8",
  },
  {
    label: "In-Browser Execution",
    value: "WebContainers (Node.js in WebAssembly) · Client-side sandboxing · Zero backend latency",
    accent: "#6366f1",
  },
  {
    label: "Editor Surface & VFS",
    value: "Monaco Editor · TypeScript language server · In-memory Virtual File System (VFS)",
    accent: "#10b981",
  },
  {
    label: "Terminal & Process Manager",
    value: "xterm.js emulator · Shell command pipeline · Live dev server stdout/stderr stream",
    accent: "#f59e0b",
  },
  {
    label: "Live Web Preview",
    value: "Isolated iframe sandbox · Vite/Next.js HMR relay · Responsive viewport preview",
    accent: "#ec4899",
  },
];

const ENGINEERING_CHALLENGES = [
  {
    number: "01",
    title: "Browser Cross-Origin Isolation (COOP & COEP)",
    status: "solved",
    body: "Running WebContainers requires SharedArrayBuffer, which modern browsers restrict behind strict Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy headers. Configured custom service worker proxies and edge header rewrites to maintain secure isolation without breaking external assets.",
  },
  {
    number: "02",
    title: "Atomic Multi-File Code Synthesis",
    status: "solved",
    body: "Standard LLM output often hallucinates missing dependencies or breaks file imports. Built a structured JSON scaffolding schema that outputs a complete manifest of package.json, configs, and source files validated before writing to the in-memory virtual file system.",
  },
  {
    number: "03",
    title: "Real-Time Terminal Streaming & ANSI Emulation",
    status: "solved",
    body: "Mapped WebContainer process streams directly to an xterm.js terminal canvas. Handled ANSI escape codes, terminal resizing, and process exit codes to provide an authentic command-line feel for `npm install` and `npm run dev`.",
  },
  {
    number: "04",
    title: "Client-Side Dev Server Port Forwarding",
    status: "solved",
    body: "Intercepted WebContainer server-ready events to capture ephemeral local ports (e.g. 3000, 5173) and routed them directly to an isolated live preview iframe with hot-module reloading.",
  },
  {
    number: "05",
    title: "Two-Way Synchronization Between Editor & Runtime",
    status: "ongoing",
    body: "Implemented debounced file watchers on the Virtual File System so code edits in the Monaco editor instantly propagate into the WebContainer file tree without causing race conditions during active package installations.",
  },
];

const TECH_CARDS = [
  {
    title: "In-Browser Runtime",
    tag: "WebContainers / WASM",
    body: "Node.js environment executing entirely inside the browser's JavaScript engine via WebAssembly, removing backend compute costs and server latency.",
  },
  {
    title: "Code Intelligence",
    tag: "Monaco + LSP",
    body: "Full VS Code editor experience with syntax highlighting, autocomplete, TypeScript diagnostic errors, and multi-tab buffer management.",
  },
  {
    title: "Prompt-to-App Engine",
    tag: "AI SDK / Vercel AI",
    body: "Multi-step reasoning pipeline that translates high-level user specifications into production-ready project architectures and verified codebases.",
  },
  {
    title: "Live Execution",
    tag: "Vite / Next.js Preview",
    body: "Immediate visual feedback loop where code modifications reflect in real-time within an isolated responsive browser viewport.",
  },
  {
    title: "Terminal Pipeline",
    tag: "xterm.js / PTY",
    body: "Authentic terminal emulator supporting standard Unix commands, interactive process management, and live build logs.",
  },
  {
    title: "Cloud Infrastructure",
    tag: "Vercel Edge & Serverless",
    body: "Distributed edge deployment ensuring instant global loading, secure SSL terminations, and high availability.",
  },
];

const ROADMAP = [
  { label: "Git repository export and direct GitHub commit integration", status: "in-progress" },
  { label: "Custom package manager caching in IndexedDB for faster boots", status: "planned" },
  { label: "Full-stack Python & Rust WebAssembly runtime support", status: "planned" },
  { label: "Multiplayer pair-programming with WebRTC state sync", status: "planned" },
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

export default function BuildZeroProjectPage(): ReactNode {
  const isValidUrl = isValidHttpsUrl(BUILDZERO_DEPLOYMENT_URL);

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
              <p className="mb-4 font-mono text-xs font-semibold tracking-widest uppercase text-sky-500 dark:text-sky-400">
                AI ENGINEERING / CLOUD IDE
              </p>

              <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[1.03] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                BUILDZERO
              </h1>

              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground/65 sm:text-2xl">
                An AI-powered in-browser cloud development environment (Polaris IDE)
                that turns natural language intent into scaffolded, running full-stack applications.
              </p>

              <p className="mt-4 max-w-xl font-mono text-sm italic text-foreground/50">
                &ldquo;From natural language intent to live running applications in the browser.&rdquo;
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                {isValidUrl && (
                  <a
                    href={BUILDZERO_DEPLOYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Launch Live Demo for BUILDZERO (opens in a new tab)"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 shadow-sm"
                  >
                    <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
                    <span>Launch Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                <a
                  href="#architecture"
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-foreground/12 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
                >
                  Explore Architecture
                </a>
              </div>
            </div>

            {/* Right: Metadata panel */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 border-t border-foreground/10 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Role</dt>
                <dd className="mt-2 text-sm font-medium">AI Engineer &amp; Full-Stack Developer</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Category</dt>
                <dd className="mt-2 text-sm font-medium">Cloud IDE / In-Browser Runtime</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.12em] text-foreground/45">Status</dt>
                <dd className="mt-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/8 px-2.5 py-0.5 text-xs font-mono font-medium text-emerald-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live Production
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
                  {[
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "WebContainers",
                    "Monaco Editor",
                    "AI SDK",
                    "Vercel",
                  ].map((tool) => (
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
          <div
            className="relative mt-14 overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/3 sm:mt-18"
            style={{ aspectRatio: "16/10" }}
          >
            <Image
              src="/buildzero/buildzero-cover.svg"
              alt="BuildZero (Polaris IDE) — AI-powered in-browser cloud development environment"
              fill
              priority
              sizes="(min-width: 1280px) 1100px, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        {/* ── Live Demo Section ── */}
        <BuildZeroLiveDemo deploymentUrl={BUILDZERO_DEPLOYMENT_URL} />

        {/* ── Case Study Sections ── */}
        <div id="case-study" className="mt-24 space-y-24 scroll-mt-28 sm:mt-32">
          {/* Section 1: The Challenge */}
          <section className="grid gap-8 border-t border-foreground/10 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/40">
                01 / PROBLEM SPACE
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                The Challenge
              </h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/75">
              <p>
                Generative AI has transformed software authoring, but most developer-facing AI tools remain trapped in chat terminals or static copy-paste text boxes. Users receive disconnected code snippets that must be manually saved into files, configured with dependencies, and debugged locally.
              </p>
              <p>
                Meanwhile, traditional cloud IDEs rely on heavy remote server containers that carry high compute overhead, long cold-boot times, and network latency on every command.
              </p>
              <p className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-6 text-foreground font-medium">
                The goal for <strong className="text-sky-500 dark:text-sky-400">BUILDZERO (Polaris IDE)</strong> was to combine intelligent AI project scaffolding with genuine in-browser code execution — giving developers an instant, frictionless path from prompt to running application without local toolchain installation.
              </p>
            </div>
          </section>

          {/* Section 2: Architecture */}
          <section id="architecture" className="grid gap-8 border-t border-foreground/10 pt-16 scroll-mt-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/40">
                02 / ARCHITECTURE
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                System Architecture
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/60">
                Five decoupled layers coordinate code generation, execution, editing, and preview directly inside the client sandbox.
              </p>
            </div>

            <div className="space-y-4">
              {ARCH_LAYERS.map((layer, index) => (
                <div
                  key={layer.label}
                  className="flex flex-col gap-2 rounded-2xl border border-foreground/8 bg-foreground/3 p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: layer.accent }}
                    />
                    <div>
                      <p className="font-mono text-xs text-foreground/50">
                        LAYER {String(index + 1).padStart(2, "0")}
                      </p>
                      <p className="font-medium text-foreground">{layer.label}</p>
                    </div>
                  </div>
                  <p className="font-mono text-xs text-foreground/60 sm:text-right sm:max-w-xs">
                    {layer.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Engineering Challenges */}
          <section className="grid gap-8 border-t border-foreground/10 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/40">
                03 / HARD PROBLEMS
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Engineering Challenges
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/60">
                Technical hurdles encountered when bringing a full-featured IDE and runtime into browser boundaries.
              </p>
            </div>

            <div className="space-y-6">
              {ENGINEERING_CHALLENGES.map((challenge) => (
                <div
                  key={challenge.number}
                  className="rounded-2xl border border-foreground/8 bg-foreground/2 p-6 transition-colors hover:border-foreground/15"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-foreground/40">
                        {challenge.number}
                      </span>
                      <h3 className="font-medium text-foreground sm:text-lg">
                        {challenge.title}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-mono font-medium ${
                        STATUS_COLORS[challenge.status] ?? ""
                      }`}
                    >
                      {STATUS_LABELS[challenge.status]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                    {challenge.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Technical Breakdown */}
          <section className="grid gap-8 border-t border-foreground/10 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/40">
                04 / IMPLEMENTATION
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Technical Stack
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {TECH_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between rounded-2xl border border-foreground/8 bg-foreground/2 p-5"
                >
                  <div>
                    <span className="font-mono text-xs text-sky-500 dark:text-sky-400">
                      {card.tag}
                    </span>
                    <h3 className="mt-2 font-medium text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-foreground/60">
                      {card.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Roadmap */}
          <section className="grid gap-8 border-t border-foreground/10 pt-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest uppercase text-foreground/40">
                05 / FUTURE WORK
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Roadmap
              </h2>
            </div>

            <div className="space-y-3">
              {ROADMAP.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-foreground/6 bg-foreground/2 px-5 py-4"
                >
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-mono font-medium ${
                      STATUS_COLORS[item.status] ?? ""
                    }`}
                  >
                    {STATUS_LABELS[item.status]}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ── Bottom Project Navigation ── */}
        <div className="mt-28 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-8 sm:mt-36">
          <Link
            href="/projects"
            className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-foreground/65 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          {isValidUrl && (
            <a
              href={BUILDZERO_DEPLOYMENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Launch Live Demo for BUILDZERO (opens in a new tab)"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 shadow-sm"
            >
              <span>Launch Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    </main>
  );
}
