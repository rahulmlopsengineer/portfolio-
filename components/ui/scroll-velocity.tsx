"use client";

import type { ComponentType, CSSProperties, ReactNode, RefObject } from "react";
import ScrollVelocityCore from "./scroll-velocity-core";

type ScrollVelocityProps = {
  scrollContainerRef?: RefObject<HTMLElement | null>;
  texts?: string[];
  velocity?: number;
  className?: string;
  damping?: number;
  stiffness?: number;
  numCopies?: number;
  velocityMapping?: { input: number[]; output: number[] };
  parallaxClassName?: string;
  scrollerClassName?: string;
  parallaxStyle?: CSSProperties;
  scrollerStyle?: CSSProperties;
  separator?: ReactNode;
  pauseOnHover?: boolean;
  fadeEdges?: boolean;
  skewWithVelocity?: number;
  scaleWithVelocity?: number;
  outlineAlternate?: boolean;
  gap?: number;
  fontSize?: string | number;
  fontWeight?: string | number;
  color?: string;
  draggable?: boolean;
};

const ScrollVelocityComponent = ScrollVelocityCore as ComponentType<ScrollVelocityProps>;

export function ScrollVelocity(props: ScrollVelocityProps): ReactNode {
  return <ScrollVelocityComponent {...props} />;
}
