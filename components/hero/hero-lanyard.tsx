"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const Lanyard = dynamic(() => import("@/components/lanyard/lanyard"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[28rem] w-full items-center justify-center">
      <div className="h-48 w-32 animate-pulse rounded-xl bg-foreground/8" />
    </div>
  ),
});

export function HeroLanyard(): ReactNode {
  return (
    <Lanyard 
      position={[0, 0, 10]}
      gravity={[0, -40, 0]}
      fov={20}
      transparent
      frontImage="/lanyard/josh-portrait.webp"
      backImage="/lanyard/josh-portrait.webp"
      imageFit="cover"
      cardScale={2}
      lanyardLength={0.9}
    />
  );
}
