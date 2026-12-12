"use client";

import { PROJECTS } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { TiltCard } from "@/components/shared/tilt-card";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Projects"
          title="Featured Projects"
          description="Real-world full-stack web applications and Python projects with open-source repositories."
        />

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <TiltCard>
                <article
                  className={`neon-border group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.gradient} p-6 sm:p-7 backdrop-blur-xl transition-shadow duration-500 ${project.glow} hover:shadow-[0_0_50px_rgba(34,211,238,0.35)]`}
                >
                  <div className="absolute inset-0 bg-[#030308]/60 backdrop-blur-sm" />
                  <div className="relative z-10 flex flex-1 flex-col">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 text-base font-bold text-cyan-400">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github size={18} />
                      </a>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex gap-3">
                      <MagneticButton
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        className="flex-1 !px-4 !py-2.5 text-xs font-semibold"
                      >
                        <Github size={15} />
                        GitHub Repository
                        <ExternalLink size={13} className="opacity-70" />
                      </MagneticButton>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl transition-opacity group-hover:opacity-100 opacity-50" />
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
