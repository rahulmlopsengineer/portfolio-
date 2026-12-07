import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/motion-primitives";

export function ContactCard(): ReactNode {
  return (
    <section className="mx-auto w-full max-w-[1600px] px-6 pb-14 sm:px-10 sm:pb-20 lg:px-14">
      <FadeIn>
        <div className="contact-panel relative overflow-hidden border-y border-foreground/15 py-12 sm:py-16">
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="mb-4 font-mono text-xs tracking-[0.18em] text-foreground/55 uppercase">
                That’s all for now
              </p>
              <h2 className="max-w-[14ch] text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] font-medium tracking-[-0.07em] text-foreground">
                Curious about what I’m building?
              </h2>
              <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-foreground/65 sm:text-lg">
                Explore my current projects and the ideas behind them.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/projects"
                className="focus-ring group inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
              >
                Explore projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="focus-ring inline-flex min-h-12 items-center rounded-full border border-foreground/20 px-5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
              >
                About Rahul
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
