"use client";

import { SERVICES } from "@/lib/services-data";
import { SectionHeading } from "@/components/shared/section-heading";
import { loadCanvas } from "@/components/three/dynamic-canvas";
import { motion } from "framer-motion";

const Holograms = loadCanvas(
  () => import("@/components/three/holograms").then((m) => ({ default: m.Holograms })),
  "h-[200px] w-full"
);

export function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Services"
          title="What I Build"
          description="End-to-end solutions from AI systems to cinematic web experiences."
        />

        <div className="mb-12 flex justify-center">
          <div className="w-full max-w-md glass rounded-3xl p-4">
            <Holograms />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass neon-border group rounded-3xl p-8 transition-all duration-500 hover:bg-white/[0.07]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 text-cyan-400 transition-shadow group-hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]">
                <service.icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
