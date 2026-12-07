import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ScrollVelocity } from "@/components/ui/scroll-velocity";

export function PortfolioHero(): ReactNode {
  return (
    <section
      id="top"
      className="portfolio-hero relative isolate min-h-[700px] h-[min(100svh,980px)] overflow-hidden bg-[#A8A8A8] text-white dark:bg-[#101113]"
      aria-labelledby="hero-title"
    >
      <div className="portfolio-hero__meta absolute inset-x-0 top-0 z-20 flex w-full items-start justify-between gap-8">
        <Link
          href="/"
          className="focus-ring text-xl font-medium tracking-normal text-white/95"
          aria-label="Rahul, home"
        >
          @ Code by Rahul
        </Link>
        <p className="max-w-[37.5rem] text-right text-xl leading-[1.2] font-light text-white/90">
          AI &amp; machine learning engineer
          <span className="hidden sm:inline">, building useful AI systems and thoughtful digital products.</span>
          <span className="sm:hidden"> building useful digital products.</span>
        </p>
      </div>

      <div className="portfolio-hero__image pointer-events-none absolute z-0">
        <Image
          src="/portrait/rahul.png"
          alt="Portrait of Rahul, AI and machine learning engineer"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="portfolio-hero__portrait object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 dark:to-black/20" />
      </div>

      <Link
        href="#projects"
        aria-label="Jump to selected projects"
        className="portfolio-hero__arrow focus-ring group absolute z-20 hidden items-center justify-center rounded-full border border-white/55 bg-white/5 text-white backdrop-blur-sm transition-colors hover:bg-white/15 sm:flex"
      >
        <ArrowUpRight className="h-8 w-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
      </Link>

      <div
        id="hero-title"
        role="heading"
        aria-level={1}
        className="portfolio-hero__headline pointer-events-none absolute inset-x-0 top-[70%] z-10 -translate-y-1/2 text-white"
      >
        <ScrollVelocity
          texts={["AI & ML Engineer"]}
          velocity={55}
          numCopies={4}
          skewWithVelocity={12}
          scaleWithVelocity={0.08}
          fontSize="clamp(2.5rem, 14vw, 270px)"
          fontWeight={500}
          className="portfolio-hero__headline-copy"
          parallaxClassName="portfolio-hero__headline-track"
          scrollerClassName="scroller portfolio-hero__headline-scroller"
        />
      </div>
    </section>
  );
}
