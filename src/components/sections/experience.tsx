"use client";

import { EXPERIENCE } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Education & Journey"
          title="Academic & Certification Path"
          description="Formal degree coursework at SIRT Bhopal alongside specialized, grade-certified technical programs."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/30 to-transparent md:left-1/2 md:-translate-x-px" />

          {EXPERIENCE.map((item, index) => {
            const isEducation = item.category === "Education";
            return (
              <motion.div
                key={`${item.year}-${item.role}`}
                className={`relative mb-12 flex gap-8 md:mb-16 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="absolute left-4 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center md:left-1/2">
                  <span className="absolute h-3 w-3 animate-ping rounded-full bg-cyan-400/40" />
                  <span className="relative h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
                </div>

                <div className="ml-10 w-full md:ml-0 md:w-[calc(50%-2rem)]">
                  <div className="glass neon-border rounded-2xl p-6 md:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
                        {item.year}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                        {isEducation ? (
                          <GraduationCap size={12} />
                        ) : (
                          <Award size={12} />
                        )}
                        {item.category}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-violet-300/90">
                      {item.company}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="hidden w-[calc(50%-2rem)] md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
