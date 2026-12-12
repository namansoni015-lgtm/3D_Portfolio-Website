"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

function CanvasFallback({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.1) 0%, rgba(4,4,12,0.9) 70%)",
      }}
    />
  );
}

export function loadCanvas(
  importFn: () => Promise<{ default: ComponentType }>,
  className?: string
) {
  return dynamic(importFn, {
    ssr: false,
    loading: () => <CanvasFallback className={className} />,
  });
}
