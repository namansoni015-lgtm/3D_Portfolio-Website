"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { loadCanvas } from "@/components/three/dynamic-canvas";
import { motion } from "framer-motion";

const TechSphere = loadCanvas(
  () => import("@/components/three/tech-sphere").then((m) => ({ default: m.TechSphere })),
  "h-full min-h-[260px] w-full md:min-h-[300px]"
);

const GlowingCube = loadCanvas(
  () => import("@/components/three/glowing-cube").then((m) => ({ default: m.GlowingCube })),
  "h-full min-h-[180px] w-full"
);

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="section-container">
        <SectionHeading
          label="About Me"
          title="Driven by Code, Logic & Continuous Learning"
          description="Computer Science Engineering student at SIRT Bhopal dedicated to building functional, real-world software."
        />

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="glass neon-border rounded-3xl border-white/10 bg-[#06060f]/70 p-6 md:p-8">
              <p className="text-base leading-relaxed text-white/80 md:text-lg">
                <span className="font-display gradient-text text-xl font-semibold md:text-2xl">
                  Naman Soni
                </span>{" "}
                is a Computer Science Engineering student at{" "}
                <span className="text-white font-medium">SIRT Bhopal</span> with a strong interest in Web Development and emerging technologies.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-white/60 md:mt-5 md:text-base">
                Experienced in building practical frontend and full-stack web applications as well as Python-based projects. From developing healthcare clinic platforms with dedicated doctor-patient portals to engineering touchless gesture-controlled interfaces, I focus on writing clean code backed by solid database design.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-white/60 md:text-base">
                Actively seeking opportunities to expand technical knowledge, gain hands-on industry experience, and grow as a software developer.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3 md:mt-7">
                {[
                  { value: "B.Tech", label: "CSE • SIRT Bhopal" },
                  { value: "4", label: "Certifications" },
                  { value: "4", label: "GitHub Repos" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                      scale: 1.05,
                      borderColor: "rgba(34, 211, 238, 0.3)",
                      boxShadow: "0 0 20px rgba(34, 211, 238, 0.15)",
                    }}
                    className="rounded-2xl border border-cyan-500/10 bg-cyan-500/[0.04] p-3 text-center md:p-4 transition-all duration-300"
                  >
                    <div className="text-lg font-bold text-cyan-400 md:text-xl">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-[10px] text-white/50 md:text-xs">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="canvas-panel p-2 md:p-3"
            >
              <TechSphere />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="canvas-panel absolute -bottom-4 -right-2 hidden w-40 p-1.5 sm:block md:w-44"
            >
              <GlowingCube />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
