"use client";

import { TextReveal } from "@/components/shared/text-reveal";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      className="mb-10 text-center md:mb-14"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
    >
      <motion.span
        className="eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-5 py-2 text-cyan-400/90 backdrop-blur-sm"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="h-1 w-1 rounded-full bg-cyan-400" />
        {label}
      </motion.span>

      <h2 className="font-display mt-4 text-[clamp(1.85rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
        <TextReveal text={title} />
      </h2>

      <div className="cinematic-line mx-auto mt-5 w-20" />

      {description && (
        <motion.p
          className="lead-text mx-auto mt-5 max-w-2xl text-balance"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
