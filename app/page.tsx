import { ContactCard } from "@/components/contact/contact-card";
import { PortfolioHero } from "@/components/hero/portfolio-hero";
import { Projects } from "@/components/projects/projects";
import { ScrollVelocity } from "@/components/ui/scroll-velocity";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = createMetadata({
  title: "Home",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <PortfolioHero />

      <section
        id="about"
        className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-8 px-6 py-16 sm:px-10 sm:py-24 md:grid-cols-[1.25fr_0.75fr] md:items-end lg:px-14 lg:py-28"
      >
        <h2 className="max-w-[16ch] text-[clamp(2rem,4.3vw,4.8rem)] leading-[1.08] font-medium tracking-[-0.055em] text-foreground">
          I build intelligent software for real-world problems.
        </h2>
        <div className="flex max-w-[34rem] flex-col items-start gap-5 md:ml-auto">
          <p className="text-base leading-relaxed text-foreground/65 sm:text-lg">
            I’m Rahul, an AI and machine learning engineer drawn to the space
            where thoughtful product design meets practical engineering—from
            early experiments to software people can use.
          </p>
          <Link
            href="/about"
            className="focus-ring group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-foreground/65"
          >
            More about me
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-foreground/20 transition-transform group-hover:translate-x-1">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <div className="overflow-hidden bg-neutral-950 py-5 text-white sm:py-7 dark:bg-black">
        <ScrollVelocity
          texts={["AI&ML ENGINEERING"]}
          velocity={55}
          numCopies={5}
          pauseOnHover
          fadeEdges
          outlineAlternate
          gap={34}
          fontSize="clamp(3.25rem, 10vw, 9rem)"
          fontWeight={600}
          className="scroll-velocity__text"
        />
      </div>

      <div className="flex flex-col gap-16 sm:gap-24">
        <Projects withHeadline viewMoreVisible />
        <ContactCard />
      </div>
    </main>
  );
}
