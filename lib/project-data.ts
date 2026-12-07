export type ProjectIconName = "sparkles" | "compass" | "chart" | "wand" | "layers" | "bot" | "cpu" | "code";

/**
 * Reusable project deployment URLs & validators.
 * Kept in one central location to avoid hardcoding across components.
 */
export const BUILDZERO_DEPLOYMENT_URL =
  "https://buildzero-9qhyjf49m-rahulgoudsgouds-6448s-projects.vercel.app/";

export function isValidHttpsUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export type Project = {
  id: string;
  icon: ProjectIconName;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  year: string;
  role: string;
  duration: string;
  overview: string;
  challenge: string;
  outcome: string;
  responsibilities: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "resumeai",
    icon: "cpu",
    iconLabel: "ResumeAI",
    title: "AI-powered resume intelligence for evidence-led recruiter review.",
    description:
      "A recruiter-focused platform in development for organizing resumes, comparing job requirements, and reviewing supporting evidence.",
    meta: "Product & Engineering · In development",
    imageRatio: 1440 / 900,
    image: "/resumeai/resumeai-preview.svg",
    imageAlt: "Clearly labeled conceptual preview of the ResumeAI recruiter workspace",
    year: "In development",
    role: "Product & Engineering",
    duration: "Active development",
    overview:
      "ResumeAI is an AI-assisted resume intelligence platform designed to help recruiters compare candidate materials against structured job requirements and inspect the evidence behind each match.",
    challenge:
      "Recruiters often review large volumes of resumes against changing job requirements. Manual screening can be time-consuming, inconsistent, and difficult to audit.",
    outcome:
      "A decision-support workflow that organizes resumes, compares job-specific requirements, and makes supporting evidence easier to inspect. Recruiters retain control of every shortlisting decision.",
    responsibilities: [
      "Resume extraction and processing foundation — status not independently verified",
      "Job-specific matching and requirement evidence — reported in the project brief",
      "Versioned analysis records — reported in the project brief",
      "Recruiter dashboard — in development",
    ],
    stack: ["Python", "FastAPI", "scikit-learn", "SQLite", "Alembic"],
  },
  {
    id: "buildzero",
    icon: "code",
    iconLabel: "BUILDZERO",
    title:
      "An AI-powered in-browser cloud development environment (Polaris IDE) — turn natural language into runnable applications.",
    description:
      "An intelligent web IDE featuring instant AI project scaffolding, in-browser WebContainer runtime, Monaco code editor, integrated terminal, and live execution.",
    meta: "AI Engineer & Full-Stack Developer, 2026",
    imageRatio: 1200 / 750,
    image: "/buildzero/buildzero-cover.svg",
    imageAlt: "BuildZero (Polaris IDE) — AI-powered in-browser cloud development environment",
    year: "2026",
    role: "AI Engineer & Full-Stack Developer",
    duration: "Production deployment",
    overview:
      "BUILDZERO (Polaris IDE) is an intelligent, in-browser cloud development platform that bridges generative AI and real software execution. Instead of outputting isolated snippets, BUILDZERO plans architectures, writes multi-file projects, installs dependencies in WebContainers, and runs live dev servers directly inside the browser.",
    challenge:
      "Traditional web-based code generators produce dead code that requires tedious local setup. Building an in-browser IDE required orchestrating secure sandboxed execution (WebContainers), reliable AI multi-step file manipulation, Monaco language server integration, and sub-second live preview reloading while handling browser security constraints.",
    outcome:
      "A deployed, live cloud development environment with prompt-to-app scaffolding, real-time code editing, terminal command execution, and instant web preview.",
    responsibilities: [
      "Full-stack WebContainer runtime & sandbox integration",
      "AI code synthesis engine & multi-file project scaffolding",
      "Monaco editor integration with syntax highlighting and tabs",
      "Virtual file system (VFS) and reactive state synchronization",
      "Browser terminal emulator with live dev server streaming",
      "Production deployment and Vercel edge infrastructure",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Monaco Editor",
      "WebContainers",
      "AI SDK",
      "Vercel",
    ],
    liveUrl: BUILDZERO_DEPLOYMENT_URL,
  },
  {
    id: "nasuki",
    icon: "cpu",
    iconLabel: "NASUKI",
    title: "An offline-first AI mobile app exploring on-device LLM inference — your AI, your device, your conversations.",
    description: "Exploring a different way to experience AI — bringing language models closer to the user with an offline-first mobile experience.",
    meta: "AI App Developer, 2026",
    imageRatio: 1200 / 750,
    image: "/nasuki/nasuki-cover.svg",
    imageAlt: "NASUKI offline AI mobile app — on-device LLM inference with llama.rn",
    year: "2026",
    role: "AI App Developer / Project Builder",
    duration: "Active development",
    overview: "NASUKI explores how AI conversations can run directly on a mobile device using local language model inference — private, offline, and yours.",
    challenge: "Many AI experiences depend entirely on remote servers. NASUKI explores how local inference can create an accessible, offline-first experience while working within the memory, storage, and performance limits of real mobile hardware.",
    outcome: "A working prototype with on-device GGUF model inference via llama.rn, persistent SQLite conversation history, local document storage for RAG workflows, and an interactive web preview of the full UI architecture.",
    responsibilities: [
      "Expo + React Native application architecture",
      "llama.rn (llama.cpp) native inference integration",
      "SQLite conversation and model persistence layer",
      "GGUF model download, storage and lifecycle management",
      "On-device retrieval-augmented generation (RAG) design",
      "Memory management and OOM mitigation for mobile",
    ],
    stack: ["React Native", "Expo", "TypeScript", "llama.rn / llama.cpp", "SQLite", "GGUF"],
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}
