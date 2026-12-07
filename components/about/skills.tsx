import {
  Bot,
  BrainCircuit,
  Braces,
  Cloud,
  Database,
  Layers,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import { FadeIn } from "@/components/ui/motion-primitives";

const SKILL_GROUPS: {
  title: string;
  description: string;
  skills: string[];
  icon: LucideIcon;
  layout: string;
}[] = [
  {
    title: "Programming Languages",
    description:
      "Python supports ResumeAI’s backend, while JavaScript and TypeScript power work across BUILDZERO, this portfolio, and NASUKI.",
    skills: ["Python", "JavaScript", "TypeScript"],
    icon: Braces,
    layout: "",
  },
  {
    title: "Machine Learning & AI",
    description:
      "A practical foundation for exploring job-specific resume analysis in ResumeAI and other useful AI product features.",
    skills: [
      "Machine Learning",
      "Natural Language Processing (NLP)",
      "Scikit-learn",
      "PyTorch",
      "NumPy",
      "TF-IDF",
      "Cosine Similarity",
    ],
    icon: BrainCircuit,
    layout: "",
  },
  {
    title: "Generative AI & LLMs",
    description:
      "BUILDZERO turns prompts into runnable projects, while NASUKI explores private, local inference with quantized models.",
    skills: [
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "LLM API Integration",
      "RAG Fundamentals",
      "Local LLM Inference",
      "GGUF",
      "Model Quantization",
    ],
    icon: Sparkles,
    layout: "",
  },
  {
    title: "Frameworks & Libraries",
    description:
      "React and Next.js shape browser-based products such as BUILDZERO; React Native supports NASUKI’s mobile experience.",
    skills: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Flask",
      "React Native",
      "Tailwind CSS",
    ],
    icon: Layers,
    layout: "xl:col-span-2",
  },
  {
    title: "Databases",
    description:
      "SQL and MongoDB foundations for organizing information in ResumeAI’s review workflows and NASUKI’s local-first conversations.",
    skills: ["MongoDB", "SQL"],
    icon: Database,
    layout: "",
  },
  {
    title: "AI Tools & Platforms",
    description:
      "Groq powers this portfolio assistant, and llama.rn connects NASUKI to on-device language model inference.",
    skills: ["Groq", "Gemini", "Claude", "Ollama", "llama.rn"],
    icon: Bot,
    layout: "",
  },
  {
    title: "Deployment",
    description:
      "API, optimization, and version-control foundations support reliable products, including BUILDZERO’s public deployment.",
    skills: [
      "Model Deployment Fundamentals",
      "Model Optimization",
      "REST APIs",
      "Git",
      "GitHub",
    ],
    icon: Cloud,
    layout: "",
  },
  {
    title: "Development Tools",
    description:
      "Vercel hosts BUILDZERO, and Android Studio supports the development workflow for NASUKI’s mobile experience.",
    skills: ["VS Code", "Android Studio", "Vercel"],
    icon: Wrench,
    layout: "",
  },
];

export function Skills(): ReactNode {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-full max-w-[70rem] px-6 pb-16 sm:px-10 sm:pb-24"
    >
      <FadeIn>
        <p className="text-foreground/50 mb-3 font-mono text-xs tracking-[0.18em] uppercase">
          Tools &amp; methods
        </p>
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="skills-heading"
            className="text-foreground text-3xl font-medium tracking-tight sm:text-4xl"
          >
            Technical skills
          </h2>
          <p className="text-foreground/60 max-w-[42ch] text-sm leading-relaxed sm:text-base">
            A focused toolkit applied across AI products, web experiences, and
            on-device experiments.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {SKILL_GROUPS.map(
          ({ title, description, skills, icon: Icon, layout }, index) => (
            <FadeIn
              key={title}
              delay={Math.min(index * 0.045, 0.28)}
              className={`min-w-0 ${layout}`}
            >
              <article className="about-glass-panel h-full rounded-[1.75rem] border border-white/80 bg-white/50 p-5 shadow-[0_16px_40px_-28px_rgba(30,35,45,0.3)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-28px_rgba(30,35,45,0.38)] sm:p-6 dark:border-white/15 dark:bg-white/[0.06] dark:shadow-black/30">
                <div className="flex items-center gap-3">
                  <span className="border-foreground/8 bg-foreground/[0.04] text-foreground/80 grid h-11 w-11 place-items-center rounded-2xl border dark:bg-white/[0.06]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-foreground/40 font-mono text-[10px] tracking-[0.16em] uppercase">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="border-foreground/8 bg-foreground/[0.035] text-foreground/75 rounded-full border px-3 py-1.5 text-xs leading-snug tracking-tight sm:text-[13px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <h3 className="text-foreground mt-6 text-lg font-medium tracking-tight">
                  {title}
                </h3>
                <p className="text-foreground/60 mt-2 text-sm leading-relaxed">
                  {description}
                </p>
              </article>
            </FadeIn>
          )
        )}
      </div>
    </section>
  );
}
