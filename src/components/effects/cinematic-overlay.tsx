"use client";

import { motion } from "framer-motion";

export function CinematicOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
      <div className="vignette absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#020206] via-[#020206]/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#020206] via-[#020206]/80 to-transparent" />

      <motion.div
        className="absolute left-0 top-1/4 h-px w-24 bg-gradient-to-r from-cyan-400/50 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
      />
      <motion.div
        className="absolute right-0 top-1/3 h-px w-32 bg-gradient-to-l from-violet-400/40 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 1 }}
      />

      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-8 w-px bg-white/10"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 1.2 + i * 0.1 }}
            style={{ originY: 0 }}
          />
        ))}
      </div>
    </div>
  );
}
