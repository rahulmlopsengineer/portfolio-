import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-28 sm:pt-36">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="about-glass-panel rounded-4xl border border-white/80 bg-white/50 p-8 shadow-[0_18px_48px_-28px_rgba(30,35,45,0.32)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 sm:p-12 dark:border-white/15 dark:bg-white/[0.06] dark:shadow-black/30">
            <h1 className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight sm:text-[2rem]">
              Hello! I&rsquo;m{" "}
              <span className="border-foreground/30 border-b pb-0.5">
                Rahul
              </span>
              .
            </h1>
            <div className="text-foreground/75 mt-6 space-y-5 text-base leading-[1.75] tracking-tight sm:mt-8 sm:text-lg">
              <p>
                I’m Rahul, an AI and machine learning engineer interested in
                turning strong ideas into useful, reliable software.
              </p>
              <p>
                I enjoy moving between the technical and product sides of a
                problem: exploring an approach, building the system, and making
                the experience clear for the people using it.
              </p>
              <p>
                My projects bring together applied AI, full-stack engineering,
                and thoughtful interface design. I’m always learning by building
                and refining real ideas.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[70rem] px-6 pb-16 sm:px-10 sm:pb-24">
        <FadeIn delay={0.1}>
          <p className="text-foreground/50 mb-3 font-mono text-xs tracking-[0.18em] uppercase">
            Current focus
          </p>
          <h2 className="text-foreground mb-8 text-3xl font-medium tracking-tight sm:text-4xl">
            What I like building
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                "Applied AI",
                "Practical machine-learning features that make a clear difference in a product.",
              ],
              [
                "Full-stack tools",
                "Useful web applications that connect thoughtful interfaces to dependable systems.",
              ],
              [
                "On-device AI",
                "Experiments in private, offline-first experiences powered by local models.",
              ],
              [
                "Product engineering",
                "Taking an idea from early exploration through to a usable, polished experience.",
              ],
            ].map(([title, description]) => (
              <article
                key={title}
                className="about-glass-panel rounded-3xl border border-white/80 bg-white/50 p-6 shadow-[0_16px_40px_-28px_rgba(30,35,45,0.3)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-28px_rgba(30,35,45,0.38)] sm:p-7 dark:border-white/15 dark:bg-white/[0.06] dark:shadow-black/30"
              >
                <h3 className="text-foreground text-lg font-medium tracking-tight">
                  {title}
                </h3>
                <p className="text-foreground/65 mt-3 max-w-[38ch] text-sm leading-relaxed sm:text-base">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </FadeIn>
      </section>

      <Skills />

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
