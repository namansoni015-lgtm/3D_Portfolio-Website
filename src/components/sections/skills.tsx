"use client";

import { SKILLS } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { motion } from "framer-motion";

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Skills"
          title="Tech Arsenal"
          description="A curated stack for building intelligent, scalable, and beautiful software."
        />

        <motion.div
          className="flex flex-wrap justify-center gap-3 md:gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.05 } },
          }}
        >
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill}
              variants={{
                hidden: { opacity: 0, scale: 0.8, y: 20 },
                show: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: { duration: 0.4, delay: i * 0.02 },
                },
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(34, 211, 238, 0.2)",
              }}
              className="group cursor-default rounded-2xl border border-white/8 bg-white/5 px-5 py-3 text-sm font-medium text-white/70 backdrop-blur-md transition-colors hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400/50 transition-colors group-hover:bg-cyan-400" />
              {skill}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
