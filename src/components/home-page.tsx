"use client";

import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Services } from "@/components/sections/services";
import { Contact } from "@/components/sections/contact";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

function SectionWrap({
  children,
  delay = 0,
  showDivider = true,
}: {
  children: React.ReactNode;
  delay?: number;
  showDivider?: boolean;
}) {
  return (
    <>
      {showDivider && <div className="section-divider" aria-hidden />}
      <ScrollReveal delay={delay} y={28}>
        {children}
      </ScrollReveal>
    </>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <SectionWrap delay={0.05}>
        <Skills />
      </SectionWrap>
      <SectionWrap delay={0.08}>
        <Projects />
      </SectionWrap>
      <SectionWrap delay={0.1}>
        <Experience />
      </SectionWrap>
      <SectionWrap delay={0.12}>
        <Services />
      </SectionWrap>
      <SectionWrap delay={0.14}>
        <Contact />
      </SectionWrap>
    </>
  );
}
