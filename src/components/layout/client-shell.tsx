"use client";

import { Navbar } from "@/components/layout/navbar";
import { AnimatedGradient } from "@/components/effects/animated-gradient";
import { Particles } from "@/components/effects/particles";
import { SmoothScrollProvider } from "@/providers/smooth-scroll-provider";

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <AnimatedGradient />
      <Particles />
      <Navbar />
      <main>{children}</main>
    </SmoothScrollProvider>
  );
}
