"use client";

import {
  Cpu,
  FileText,
  HardDrive,
  MessageSquare,
  Moon,
  RotateCcw,
  Send,
  Sun,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FadeIn } from "@/components/ui/motion-primitives";

type Tab = "chat" | "models" | "docs" | "profile";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  metrics?: {
    tokensPerSec: number;
    ttftMs: number;
    tokens: number;
    context: number;
  };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    role: "assistant",
    text: "Hi! I'm Gamma 2B running locally on your device via 4-bit GGUF quantization. Zero telemetry, zero cloud dependencies. What would you like to explore?",
    metrics: {
      tokensPerSec: 15.4,
      ttftMs: 290,
      tokens: 38,
      context: 112,
    },
  },
];

const PRESET_PROMPTS = [
  "How does on-device inference work without cloud servers?",
  "What are the memory limits of mobile SLMs like Gemma 2B?",
  "How does offline RAG process documents locally?",
];

const MODEL_RESPONSES: Record<string, string> = {
  "How does on-device inference work without cloud servers?":
    "On-device inference runs the neural network weights directly in mobile RAM and compute (CPU/GPU/NPU). In NASUKI, the Gemma 2 2B model is quantized to 4-bit GGUF (~1.85 GB) and executed natively via llama.rn (llama.cpp). Every token is calculated on-chip, so queries never leave your device.",
  "What are the memory limits of mobile SLMs like Gemma 2B?":
    "Mobile operating systems aggressively terminate background tasks that exceed strict RAM thresholds (often 2–3 GB on phones with 6GB total RAM). NASUKI employs memory mapping (mmap) to stream model weights without duplicative buffer copies, reserving context memory and preventing Out-Of-Memory (OOM) crashes.",
  "How does offline RAG process documents locally?":
    "Local RAG chunks documents stored in the device's SQLite database, embeds them using a lightweight on-device embedding model, and performs cosine vector lookups entirely in memory before passing relevant context into the LLM prompt.",
};

const DEFAULT_FALLBACK_RESPONSE =
  "I received your message on-device. In NASUKI, every prompt is parsed by the local inference pipeline using llama.rn native bindings, maintaining complete privacy and predictable response times even without cell service.";

export function NasukiLiveDemo(): ReactNode {
  const [activeTab, setActiveTab] = useState<Tab>("chat");
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputPrompt, setInputPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, streamingText]);

  const handleSendMessage = (textToSend?: string): void => {
    const text = (textToSend ?? inputPrompt).trim();
    if (!text || isGenerating) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputPrompt("");
    setIsGenerating(true);
    setStreamingText("");

    const targetAnswer =
      MODEL_RESPONSES[text] ?? DEFAULT_FALLBACK_RESPONSE;

    let index = 0;
    const interval = window.setInterval(() => {
      index += 3;
      if (index <= targetAnswer.length) {
        setStreamingText(targetAnswer.slice(0, index));
      } else {
        window.clearInterval(interval);
        setStreamingText("");
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: targetAnswer,
            metrics: {
              tokensPerSec: +(14 + Math.random() * 2).toFixed(1),
              ttftMs: Math.floor(280 + Math.random() * 60),
              tokens: Math.floor(targetAnswer.split(" ").length * 1.3),
              context: Math.floor(150 + Math.random() * 50),
            },
          },
        ]);
        setIsGenerating(false);
      }
    }, 28);
  };

  const handleRestartDemo = (): void => {
    setMessages(INITIAL_MESSAGES);
    setStreamingText("");
    setIsGenerating(false);
    setInputPrompt("");
    setDownloadProgress(null);
  };

  const simulateDownload = (): void => {
    if (downloadProgress !== null) return;
    setDownloadProgress(0);
    const interval = window.setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) return 0;
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <section id="demo" aria-labelledby="demo-heading" className="w-full scroll-mt-24 py-16 sm:py-24">
      <FadeIn>
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3.5 py-1 text-xs font-mono font-medium tracking-wide text-red-500 dark:text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            INTERACTIVE WEB PREVIEW
          </div>
          <h2
            id="demo-heading"
            className="mt-4 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Experience NASUKI
          </h2>
          <p className="mt-4 text-lg text-foreground/70 sm:text-xl">
            Explore the interface and experience the direction of local AI on mobile.
          </p>
        </div>

        {/* Demo Controls Bar */}
        <div className="mx-auto mt-10 flex max-w-md flex-wrap items-center justify-between gap-3 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-3 text-xs font-mono dark:bg-[#171B1F]">
          <div className="flex items-center gap-2 text-foreground/75">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>LOCAL UI SIMULATOR</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDarkTheme(!isDarkTheme)}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-foreground/10 px-2.5 py-1 text-foreground/70 transition-colors hover:text-foreground"
              aria-label="Toggle device theme"
            >
              {isDarkTheme ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDarkTheme ? "Light UI" : "Dark UI"}</span>
            </button>
            <button
              type="button"
              onClick={handleRestartDemo}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-foreground/10 px-2.5 py-1 text-foreground/70 transition-colors hover:text-foreground"
              aria-label="Reset demo to default"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Smartphone Hardware Frame */}
        <div className="relative mx-auto mt-8 w-full max-w-[390px] px-2 sm:px-0">
          <div className="relative overflow-hidden rounded-[48px] border-[10px] border-[#1d1d23] bg-[#0c0c0e] shadow-2xl ring-1 ring-white/10">
            {/* Dynamic Island / Hardware notch */}
            <div className="absolute top-2 left-1/2 z-30 -translate-x-1/2">
              <div className="flex h-5 w-28 items-center justify-between rounded-full bg-black px-2.5">
                <span className="h-2 w-2 rounded-full bg-[#1b1b22]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#14141c] ring-1 ring-white/5" />
              </div>
            </div>

            {/* Simulated Phone Screen Viewport */}
            <div
              className={`flex h-[680px] flex-col transition-colors duration-200 ${
                isDarkTheme ? "bg-[#0e0e10] text-[#f5f5f7]" : "bg-[#ffffff] text-[#111114]"
              }`}
            >
              {/* Phone Status Bar */}
              <div
                className={`flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-semibold tracking-tight ${
                  isDarkTheme ? "text-neutral-400" : "text-neutral-600"
                }`}
              >
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[9px] font-mono text-red-500 font-bold">
                    OFFLINE
                  </span>
                  <span>5G</span>
                  <div className="h-2.5 w-5 rounded-xs border border-current p-0.5">
                    <div className="h-full w-3/4 rounded-2xs bg-current" />
                  </div>
                </div>
              </div>

              {/* App Navigation Bar with Authentic Logo Mark */}
              <div
                className={`flex items-center justify-between border-b px-5 py-3 ${
                  isDarkTheme
                    ? "border-neutral-800/80 bg-[#141416]/90"
                    : "border-neutral-200/90 bg-[#fafafa]/90"
                } backdrop-blur-md`}
              >
                <div className="flex items-center gap-2.5">
                  {/* Authentic SVG Logo Mark */}
                  <svg width="24" height="24" viewBox="0 0 100 100" aria-label="NASUKI Logo">
                    <path
                      d="M88 50 L69 83 L31 83 L12 50 L31 17 L69 17 Z"
                      stroke={isDarkTheme ? "#ffffff" : "#111114"}
                      strokeWidth="7"
                      strokeLinejoin="round"
                      fill="none"
                    />
                    <line x1="50" y1="47" x2="50" y2="26" stroke={isDarkTheme ? "#ffffff" : "#111114"} strokeWidth="5" strokeLinecap="round" />
                    <line x1="50" y1="47" x2="69" y2="40" stroke={isDarkTheme ? "#ffffff" : "#111114"} strokeWidth="5" strokeLinecap="round" />
                    <line x1="50" y1="47" x2="63" y2="66" stroke={isDarkTheme ? "#ffffff" : "#111114"} strokeWidth="5" strokeLinecap="round" />
                    <line x1="50" y1="47" x2="37" y2="66" stroke={isDarkTheme ? "#ffffff" : "#111114"} strokeWidth="5" strokeLinecap="round" />
                    <line x1="50" y1="47" x2="31" y2="40" stroke={isDarkTheme ? "#ffffff" : "#111114"} strokeWidth="5" strokeLinecap="round" />
                    <circle cx="50" cy="47" r="6" fill="#e24a4a" />
                    <circle cx="50" cy="26" r="4.5" fill={isDarkTheme ? "#ffffff" : "#111114"} />
                    <circle cx="69" cy="40" r="4.5" fill={isDarkTheme ? "#ffffff" : "#111114"} />
                    <circle cx="63" cy="66" r="4.5" fill={isDarkTheme ? "#ffffff" : "#111114"} />
                    <circle cx="37" cy="66" r="4.5" fill={isDarkTheme ? "#ffffff" : "#111114"} />
                    <circle cx="31" cy="40" r="4.5" fill={isDarkTheme ? "#ffffff" : "#111114"} />
                  </svg>
                  <span className="font-bold tracking-tight text-sm">NASUKI</span>
                </div>

                <div className="flex items-center gap-1.5 rounded-full border border-current/10 px-2.5 py-0.5 text-[10px] font-mono">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Gamma 2B (Local)</span>
                </div>
              </div>

              {/* Viewport Content by Tab */}
              <div className="relative flex-1 overflow-hidden">
                {/* 1. CHAT TAB */}
                {activeTab === "chat" && (
                  <div className="flex h-full flex-col">
                    {/* Chat Messages Scrollable Feed */}
                    <div
                      ref={chatScrollRef}
                      className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4 text-xs"
                    >
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            msg.role === "user" ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                              msg.role === "user"
                                ? isDarkTheme
                                  ? "bg-neutral-100 text-neutral-900 rounded-tr-xs"
                                  : "bg-neutral-900 text-white rounded-tr-xs"
                                : isDarkTheme
                                ? "bg-[#1a1a1e] text-[#f0f0f4] rounded-tl-xs border border-white/5"
                                : "bg-[#f4f4f6] text-[#111114] rounded-tl-xs border border-black/5"
                            }`}
                          >
                            <p>{msg.text}</p>
                          </div>

                          {/* Telemetry pill for assistant response */}
                          {msg.metrics && (
                            <div className="mt-1 flex items-center gap-2 px-1 text-[9px] font-mono opacity-50">
                              <span>⚡ {msg.metrics.tokensPerSec} tok/s</span>
                              <span>•</span>
                              <span>TTFT {msg.metrics.ttftMs}ms</span>
                              <span>•</span>
                              <span>llama.rn</span>
                            </div>
                          )}
                        </div>
                      ))}

                      {/* Streaming state */}
                      {isGenerating && streamingText && (
                        <div className="flex flex-col items-start">
                          <div
                            className={`max-w-[85%] rounded-2xl rounded-tl-xs px-3.5 py-2.5 leading-relaxed ${
                              isDarkTheme
                                ? "bg-[#1a1a1e] text-[#f0f0f4] border border-red-500/30"
                                : "bg-[#f4f4f6] text-[#111114] border border-red-500/30"
                            }`}
                          >
                            <p>{streamingText}</p>
                            <span className="inline-block h-3 w-1.5 translate-y-0.5 bg-red-500 animate-pulse ml-0.5" />
                          </div>
                          <span className="mt-1 text-[9px] font-mono text-red-500">
                            Streaming on-device tokens...
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Quick Preset Prompts */}
                    <div className="border-t border-current/5 px-3 py-2">
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 text-[10px]">
                        {PRESET_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => handleSendMessage(prompt)}
                            disabled={isGenerating}
                            className={`shrink-0 rounded-full border px-2.5 py-1 text-left transition-colors ${
                              isDarkTheme
                                ? "border-white/10 bg-white/5 hover:bg-white/10"
                                : "border-black/10 bg-black/5 hover:bg-black/10"
                            }`}
                          >
                            {prompt.length > 32 ? `${prompt.slice(0, 32)}…` : prompt}
                          </button>
                        ))}
                      </div>

                      {/* Input bar */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSendMessage();
                        }}
                        className="mt-2 flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={inputPrompt}
                          onChange={(e) => setInputPrompt(e.target.value)}
                          placeholder="Ask Gamma (offline)..."
                          disabled={isGenerating}
                          className={`flex-1 rounded-xl border px-3 py-2 text-xs focus:outline-hidden ${
                            isDarkTheme
                              ? "border-neutral-800 bg-[#161619] text-white focus:border-red-500/50"
                              : "border-neutral-200 bg-[#f8f8f9] text-black focus:border-red-500/50"
                          }`}
                        />
                        <button
                          type="submit"
                          disabled={isGenerating || !inputPrompt.trim()}
                          className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-500 text-white disabled:opacity-40 transition-opacity"
                          aria-label="Send message"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    </div>
                  </div>
                )}

                {/* 2. MODELS TAB */}
                {activeTab === "models" && (
                  <div className="space-y-3.5 overflow-y-auto p-4 text-xs">
                    <div className="flex items-center justify-between pb-1">
                      <h4 className="font-semibold text-sm">On-Device Models</h4>
                      <span className="font-mono text-[10px] opacity-60">GGUF Format</span>
                    </div>

                    {/* Gamma 2B (Installed) */}
                    <div
                      className={`rounded-2xl border p-3.5 ${
                        isDarkTheme
                          ? "border-red-500/30 bg-[#18181d]"
                          : "border-red-500/30 bg-[#fff5f5]"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm">Gamma</span>
                            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-mono font-medium text-emerald-500">
                              Active
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] opacity-75">
                            Gemma 2 2B instruction-tuned · 4-bit Quant
                          </p>
                        </div>
                        <span className="font-mono text-[10px] opacity-70">1.85 GB</span>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-current/10 pt-2 text-[10px] font-mono opacity-65">
                        <span>Min RAM: 4 GB</span>
                        <span>Context: 2048</span>
                      </div>
                    </div>

                    {/* Gamma Mini */}
                    <div
                      className={`rounded-2xl border p-3.5 ${
                        isDarkTheme
                          ? "border-neutral-800 bg-[#141417]"
                          : "border-neutral-200 bg-[#f7f7f9]"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-bold text-sm">Gamma Mini</span>
                          <p className="mt-1 text-[11px] opacity-75">
                            Ultra-compact SLM for low-spec devices
                          </p>
                        </div>
                        <span className="font-mono text-[10px] opacity-70">1.10 GB</span>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-current/10 pt-2 text-[10px]">
                        <span className="font-mono opacity-65">Min RAM: 3 GB</span>
                        <button
                          type="button"
                          onClick={simulateDownload}
                          className="rounded-lg bg-red-500/10 px-2.5 py-1 font-mono font-medium text-red-500 hover:bg-red-500/20"
                        >
                          {downloadProgress !== null
                            ? downloadProgress >= 100
                              ? "Installed"
                              : `${downloadProgress}%`
                            : "Download"}
                        </button>
                      </div>

                      {/* Rainbow progress bar from Figma tokens */}
                      {downloadProgress !== null && downloadProgress < 100 && (
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-700/30">
                          <div
                            className="h-full transition-all duration-200"
                            style={{
                              width: `${downloadProgress}%`,
                              backgroundImage:
                                "linear-gradient(to right, #F49AC1, #B57BE0, #7B8BE6, #4FC3D9, #57D39A)",
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Orion Pro */}
                    <div
                      className={`rounded-2xl border p-3.5 opacity-60 ${
                        isDarkTheme
                          ? "border-neutral-800 bg-[#141417]"
                          : "border-neutral-200 bg-[#f7f7f9]"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-bold text-sm">Orion Pro</span>
                          <p className="mt-1 text-[11px]">High-capacity model (Experimental)</p>
                        </div>
                        <span className="font-mono text-[10px]">3.40 GB</span>
                      </div>
                      <p className="mt-2 text-[10px] text-amber-500">
                        Requires minimum 6GB RAM on host device
                      </p>
                    </div>
                  </div>
                )}

                {/* 3. DOCS TAB */}
                {activeTab === "docs" && (
                  <div className="space-y-3.5 overflow-y-auto p-4 text-xs">
                    <div className="flex items-center justify-between pb-1">
                      <h4 className="font-semibold text-sm">Local Documents (RAG)</h4>
                      <span className="font-mono text-[10px] opacity-60">SQLite Vectors</span>
                    </div>

                    <div
                      className={`rounded-2xl border p-3.5 ${
                        isDarkTheme
                          ? "border-neutral-800 bg-[#141417]"
                          : "border-neutral-200 bg-[#f7f7f9]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-6 w-6 text-red-500" />
                        <div>
                          <p className="font-medium text-xs">Product Spec v3.pdf</p>
                          <p className="text-[10px] font-mono opacity-60">24 chunks indexed · 142 KB</p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`rounded-2xl border p-3.5 ${
                        isDarkTheme
                          ? "border-neutral-800 bg-[#141417]"
                          : "border-neutral-200 bg-[#f7f7f9]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-6 w-6 text-blue-500" />
                        <div>
                          <p className="font-medium text-xs">Architecture Notes.md</p>
                          <p className="text-[10px] font-mono opacity-60">8 chunks indexed · 38 KB</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-dashed border-current/20 p-4 text-center opacity-70">
                      <p className="text-[11px]">Grounds local chat answers without external indexing services.</p>
                    </div>
                  </div>
                )}

                {/* 4. PROFILE / SETTINGS TAB */}
                {activeTab === "profile" && (
                  <div className="space-y-3 overflow-y-auto p-4 text-xs">
                    <h4 className="font-semibold text-sm">System Diagnostics</h4>
                    <div
                      className={`space-y-2 rounded-2xl border p-3.5 font-mono text-[11px] ${
                        isDarkTheme
                          ? "border-neutral-800 bg-[#141417]"
                          : "border-neutral-200 bg-[#f7f7f9]"
                      }`}
                    >
                      <div className="flex justify-between">
                        <span className="opacity-60">Runtime</span>
                        <span>llama.rn (C++ native)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-60">Storage</span>
                        <span>SQLite + GGUF FS</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-60">Model Size</span>
                        <span>1.85 GB allocated</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="opacity-60">Privacy Mode</span>
                        <span className="text-emerald-500 font-bold">100% Offline</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating Bottom Navigation Bar (Matching NASUKI BottomNavigation.tsx) */}
              <div
                className={`flex items-center justify-around border-t py-2 px-3 text-[10px] font-medium ${
                  isDarkTheme
                    ? "border-neutral-800/80 bg-[#121215]"
                    : "border-neutral-200/90 bg-[#f7f7f9]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab("chat")}
                  className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
                    activeTab === "chat"
                      ? "text-red-500 font-bold"
                      : isDarkTheme
                      ? "text-neutral-400 hover:text-white"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Chats</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("models")}
                  className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
                    activeTab === "models"
                      ? "text-red-500 font-bold"
                      : isDarkTheme
                      ? "text-neutral-400 hover:text-white"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  <HardDrive className="h-4 w-4" />
                  <span>Models</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("docs")}
                  className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
                    activeTab === "docs"
                      ? "text-red-500 font-bold"
                      : isDarkTheme
                      ? "text-neutral-400 hover:text-white"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  <span>Docs</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("profile")}
                  className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors ${
                    activeTab === "profile"
                      ? "text-red-500 font-bold"
                      : isDarkTheme
                      ? "text-neutral-400 hover:text-white"
                      : "text-neutral-500 hover:text-black"
                  }`}
                >
                  <Cpu className="h-4 w-4" />
                  <span>Engine</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Footnote Note */}
        <p className="mx-auto mt-4 max-w-md text-center text-xs text-foreground/50">
          This interactive preview reproduces the React Native UI flow, chat state, and model catalog from the NASUKI repository. Full native inference runs on Android hardware via <code className="font-mono text-foreground/70">llama.rn</code>.
        </p>
      </FadeIn>
    </section>
  );
}
