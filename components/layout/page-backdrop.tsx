"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, type ReactNode } from "react";
import GradientWaves from "../ui/gradient-waves";

/**
 * PageBackdrop — theme-aware animated wave background.
 *
 * Strategy: We use the system `prefers-color-scheme` media query as the
 * initial color source so the correct light/dark wave palette is applied on
 * the very first render (before React hydration completes). Once the
 * next-themes `resolvedTheme` is available we switch over to the user's
 * explicit preference, keeping the two in sync.
 *
 * This eliminates the dark-flash that previously occurred while `mounted`
 * transitioned from false → true, which caused a noticeable "blank backdrop"
 * moment before the hero content animated in.
 */
export function PageBackdrop(): ReactNode {
  const { resolvedTheme } = useTheme();

  // Initialise from the OS colour-scheme so the first render is already correct
  const [isLight, setIsLight] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  useEffect(() => {
    // Once next-themes resolves, use the user's explicit preference
    if (resolvedTheme) {
      setIsLight(resolvedTheme === "light");
    }
  }, [resolvedTheme]);

  // Keep in sync if the OS preference changes while page is open and no explicit
  // user preference is set (system theme mode)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const handler = (e: MediaQueryListEvent) => {
      // Only update from OS if the user hasn't set an explicit theme
      if (!resolvedTheme || resolvedTheme === "system") {
        setIsLight(e.matches);
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [resolvedTheme]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <div className="absolute inset-0 pointer-events-auto">
        <GradientWaves
          horizonColor={isLight ? "#e9d5ff" : "#2a1845"}
          waveColor={isLight ? "#c084fc" : "#5d3b82"}
          crestColor={isLight ? "#7e22ce" : "#bfa5e6"}
          lightMode={isLight}
          speed={0.3}
          amplitude={2.3}
          waveScale={0.55}
          relief={0.85}
          lightAngle={120}
          opacity={1}
          brightness={1}
          mouseInteraction
          swellOnClick
          className="h-full w-full"
        />
      </div>
    </div>
  );
}
