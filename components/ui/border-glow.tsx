"use client";

import { useCallback, useState } from "react";
import type { PointerEvent, ReactNode } from "react";

export interface BorderGlowProps {
  children: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
}

export default function BorderGlow({
  children,
  className = "",
  edgeSensitivity = 30,
  glowColor: _glowColor = "0 0% 88%",
  backgroundColor = "#0a0a0a",
  borderRadius = 28,
  glowRadius: _glowRadius = 32,
  glowIntensity: _glowIntensity = 1,
  coneSpread = 25,
  animated = false,
  colors = ["#fafafa", "#737373", "#262626"],
}: BorderGlowProps): ReactNode {
  const [pointer, setPointer] = useState({ angle: 45, proximity: animated ? 1 : 0 });
  const [hovered, setHovered] = useState(animated);

  const updatePointer = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const dx = x - rect.width / 2;
      const dy = y - rect.height / 2;
      const closestEdge = Math.min(x, y, rect.width - x, rect.height - y);
      const proximity = 1 - Math.min(1, closestEdge / Math.max(1, (Math.min(rect.width, rect.height) * edgeSensitivity) / 100));
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      setPointer({ angle, proximity });
    },
    [edgeSensitivity],
  );

  const visible = hovered && pointer.proximity > 0.01;
  const opacity = visible ? pointer.proximity : 0;
  const angle = `${pointer.angle.toFixed(2)}deg`;
  const coneStart = Math.max(0, 50 - coneSpread / 2);
  const coneEnd = Math.min(100, 50 + coneSpread / 2);
  const borderGradient = `conic-gradient(from ${angle} at 50% 50%, transparent 0 ${coneStart - 12}%, ${colors[2] ?? "#262626"} ${coneStart}%, ${colors[0] ?? "#fafafa"} 50%, ${colors[1] ?? "#737373"} ${coneEnd}%, transparent ${coneEnd + 12}% 100%)`;

  return (
    <div
      className={`group relative isolate ${className}`.trim()}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onPointerMove={updatePointer}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] p-px transition-opacity duration-300"
        style={{
          opacity,
          background: borderGradient,
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
        }}
      />
      <div
        className="relative overflow-hidden rounded-[inherit] border"
        style={{
          backgroundColor,
          borderColor: "rgb(255 255 255 / 14%)",
          borderRadius,
        }}
      >
        {children}
      </div>
    </div>
  );
}
