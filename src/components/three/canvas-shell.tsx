"use client";

import type { CanvasProps } from "@react-three/fiber";
import * as THREE from "three";

/** Transparent WebGL canvas — prevents white boxes on dark UI */
export const transparentCanvasProps = {
  gl: {
    alpha: true,
    antialias: true,
    powerPreference: "high-performance" as const,
    toneMapping: THREE.ACESFilmicToneMapping,
    toneMappingExposure: 1.2,
  },
  style: { background: "transparent" } as const,
  onCreated: ({ gl }: { gl: THREE.WebGLRenderer }) => {
    gl.setClearColor(0x000000, 0);
  },
} satisfies Partial<CanvasProps>;

export function CanvasFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="relative h-full w-full [&_canvas]:!bg-transparent">
        {children}
      </div>
    </div>
  );
}
