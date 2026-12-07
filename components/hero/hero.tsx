import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import BorderGlow from "@/components/ui/border-glow";
import { HeroLanyard } from "./hero-lanyard";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-32 pb-24 sm:px-10 sm:pt-40 sm:pb-32">
        <BorderGlow
          className="rounded-[28px]"
          backgroundColor="#0a0a0a"
          borderRadius={28}
          glowColor="40 80% 80%"
          glowRadius={28}
          glowIntensity={1}
          colors={["#c084fc", "#f472b6", "#38bdf8"]}
        >
          <div className="grid min-h-[34rem] grid-cols-1 items-center gap-8 px-6 py-10 sm:px-10 md:grid-cols-2 md:gap-8 md:px-12 md:py-12">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-[20px] leading-tight tracking-tight font-medium text-foreground">
              Hey
              <span aria-hidden="true" className="mx-0.5">
                👋
              </span>
              , I&rsquo;m Josh
            </p>

            <h1 className="text-[2.75rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[2.5rem] lg:text-[3.65rem]">
              <span className="block whitespace-nowrap">
                Design engineer &
              </span>
              <span className="block whitespace-nowrap">AI enthusiast</span>
            </h1>

            <p className="max-w-[34ch] text-[22px] leading-[1.4] tracking-tight text-foreground/65">
              Independent engineer focused on interfaces that feel calm,
              considered, and quietly fast.
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex h-full min-h-[28rem] justify-stretch md:justify-end">
            <div className="relative h-[28rem] w-full md:h-[32rem] md:max-w-105">
              <HeroLanyard />
            </div>
          </ScaleUnblur>
        </div>
        </BorderGlow>
      </div>
    </section>
  );
}
