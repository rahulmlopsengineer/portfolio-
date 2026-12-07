"use client";

import {
  Code2,
  ExternalLink,
  Laptop,
  Maximize2,
  RefreshCw,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { useState, useRef, type ReactNode } from "react";
import { FadeIn } from "@/components/ui/motion-primitives";
import { BUILDZERO_DEPLOYMENT_URL, isValidHttpsUrl } from "@/lib/project-data";

interface BuildZeroLiveDemoProps {
  deploymentUrl?: string;
}

export function BuildZeroLiveDemo({
  deploymentUrl = BUILDZERO_DEPLOYMENT_URL,
}: BuildZeroLiveDemoProps): ReactNode {
  const [activeTab, setActiveTab] = useState<"embedded" | "workflow">("embedded");
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const isValidUrl = isValidHttpsUrl(deploymentUrl);

  const handleReload = () => {
    setIframeLoaded(false);
    setIframeError(false);
    if (iframeRef.current) {
      iframeRef.current.src = deploymentUrl;
    }
  };

  return (
    <section id="demo" className="mt-20 scroll-mt-28 sm:mt-28">
      {/* ── Section Header ── */}
      <FadeIn className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
          <p className="font-mono text-xs font-semibold tracking-widest uppercase text-sky-500">
            LIVE DEPLOYMENT PREVIEW
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              Experience BUILDZERO
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/65 sm:text-lg">
              Step inside Polaris IDE — explore the workflow from AI-assisted
              project creation to browser-based development.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 lg:pt-0">
            {isValidUrl && (
              <a
                href={deploymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open live BUILDZERO application in a new tab"
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 shadow-sm"
              >
                <span>Open Live Application</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href="#case-study"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-foreground/12 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View Project Overview
            </a>
          </div>
        </div>
      </FadeIn>

      {/* ── Browser Frame / Live Preview Container ── */}
      <FadeIn delay={0.1} className="mt-8">
        <div className="overflow-hidden rounded-2xl border border-foreground/12 bg-neutral-950 shadow-2xl ring-1 ring-white/5">
          {/* Chrome Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-neutral-900/90 px-4 py-3 backdrop-blur-md">
            {/* Window controls */}
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 hidden font-mono text-xs text-neutral-400 sm:inline-block">
                Polaris IDE · Cloud Workspace
              </span>
            </div>

            {/* URL bar */}
            <div className="flex flex-1 max-w-md items-center gap-2 rounded-lg border border-white/10 bg-neutral-950/80 px-3 py-1.5 text-xs text-neutral-300">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              <span className="truncate font-mono text-[11px] text-neutral-400">
                {deploymentUrl}
              </span>
            </div>

            {/* View Mode Switcher + External Action */}
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-lg border border-white/10 bg-neutral-950 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab("embedded")}
                  className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeTab === "embedded"
                      ? "bg-sky-500 text-white shadow-xs"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Laptop className="h-3.5 w-3.5" />
                  <span>Live App Frame</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("workflow")}
                  className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    activeTab === "workflow"
                      ? "bg-sky-500 text-white shadow-xs"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Interactive Walkthrough</span>
                </button>
              </div>

              {activeTab === "embedded" && (
                <button
                  type="button"
                  onClick={handleReload}
                  title="Reload preview"
                  aria-label="Reload preview iframe"
                  className="focus-ring inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-neutral-950 text-neutral-400 hover:text-white"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              )}

              {isValidUrl && (
                <a
                  href={deploymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open full application in a new tab"
                  aria-label="Open full application in a new tab"
                  className="focus-ring inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-neutral-950 text-neutral-400 hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* ── Content Area ── */}
          {activeTab === "embedded" ? (
            <div className="relative min-h-[580px] w-full bg-neutral-950 sm:min-h-[680px]">
              {/* Loading State */}
              {!iframeLoaded && !iframeError && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-neutral-950 p-6 text-center">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/10">
                    <Code2 className="h-7 w-7 text-sky-400 animate-pulse" />
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="h-full w-full rounded-full bg-sky-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-sky-500" />
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-white">
                      Connecting to BUILDZERO Live Deployment
                    </h3>
                    <p className="mt-1 max-w-sm text-xs text-neutral-400">
                      Loading Polaris IDE environment from Vercel Edge.
                    </p>
                  </div>
                  <div className="mt-2 flex gap-3">
                    <a
                      href={deploymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-sky-400"
                    >
                      <span>Open Directly in Tab</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}

              {/* Iframe */}
              {isValidUrl ? (
                <iframe
                  ref={iframeRef}
                  src={deploymentUrl}
                  title="BuildZero Polaris IDE Live Deployment"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
                  onLoad={() => setIframeLoaded(true)}
                  onError={() => setIframeError(true)}
                  className="h-[580px] w-full border-0 sm:h-[680px]"
                />
              ) : (
                <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center text-neutral-400">
                  <p>Deployment URL not configured or invalid.</p>
                </div>
              )}

              {/* Informational bottom footer banner */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-neutral-900/95 px-4 py-2.5 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>
                    Embedded preview running live. For multi-window cloud workflows and terminal hotkeys, use the full application.
                  </span>
                </div>
                {isValidUrl && (
                  <a
                    href={deploymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300 font-medium"
                  >
                    <span>Launch Full Screen</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          ) : (
            /* ── Workflow & Architecture Visual Mode ── */
            <div className="p-6 sm:p-8">
              <div className="mb-6 flex flex-col gap-2 border-b border-white/10 pb-5">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                  <Zap className="h-3.5 w-3.5" />
                  <span>CORE ARCHITECTURE · POLARIS CLOUD ENGINE</span>
                </div>
                <h3 className="text-xl font-medium text-white sm:text-2xl">
                  How BUILDZERO Transforms Prompts into Running Apps
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-neutral-400">
                  A high-level inspection of the multi-stage pipeline connecting
                  AI code generation to in-browser execution.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Step 1 */}
                <div className="rounded-xl border border-white/10 bg-neutral-900/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-sky-400">01</span>
                    <Sparkles className="h-4 w-4 text-sky-400" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white">
                    AI Project Scaffolding
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                    Natural language intent is decomposed into architecture schemas, dependency trees, and individual file generation passes.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="rounded-xl border border-white/10 bg-neutral-900/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-indigo-400">02</span>
                    <Terminal className="h-4 w-4 text-indigo-400" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white">
                    WebContainer Sandbox
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                    Runs Node.js directly inside the browser using WebAssembly. Executes `npm install` and boots dev servers with zero server latency.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="rounded-xl border border-white/10 bg-neutral-900/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-400">03</span>
                    <Code2 className="h-4 w-4 text-emerald-400" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white">
                    Monaco Code Editor
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                    Full VS Code editing experience with TypeScript LSP, tabs, syntax highlighting, and live two-way file system sync.
                  </p>
                </div>

                {/* Step 4 */}
                <div className="rounded-xl border border-white/10 bg-neutral-900/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-purple-400">04</span>
                    <Laptop className="h-4 w-4 text-purple-400" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white">
                    Live Web Preview
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">
                    Instant hot-module reloading in an isolated iframe, mirroring port 3000/5173 from the client-side container directly.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-sky-500/20 bg-sky-500/10 p-4">
                <div>
                  <p className="text-sm font-medium text-sky-200">
                    Ready to see it live in action?
                  </p>
                  <p className="text-xs text-sky-300/80">
                    Launch the production deployment deployed on Vercel Edge.
                  </p>
                </div>
                {isValidUrl && (
                  <a
                    href={deploymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs font-medium text-white hover:bg-sky-400 transition-colors shadow-sm"
                  >
                    <span>Launch Live Demo ↗</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </FadeIn>
    </section>
  );
}
