"use client";

import { motion } from "framer-motion";

export function AnimatedGradient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#020206]" />

      <motion.div
        className="absolute -left-[20%] top-[-10%] h-[70vh] w-[70vh] rounded-full bg-cyan-500/[0.14] blur-[140px]"
        animate={{
          x: [0, 80, 40, 0],
          y: [0, 60, 20, 0],
          scale: [1, 1.12, 1.05, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[15%] top-[10%] h-[60vh] w-[60vh] rounded-full bg-violet-600/[0.12] blur-[130px]"
        animate={{
          x: [0, -70, -30, 0],
          y: [0, 50, 90, 0],
          scale: [1, 1.18, 1.08, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-15%] left-[25%] h-[50vh] w-[50vh] rounded-full bg-blue-700/[0.1] blur-[120px]"
        animate={{
          x: [0, 50, -20, 0],
          scale: [1, 1.15, 1.05, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 h-[40vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/[0.04] via-transparent to-violet-500/[0.04] blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="grid-bg absolute inset-0" />
      <div className="noise-overlay absolute inset-0" />
      <div className="vignette absolute inset-0 opacity-80" />
    </div>
  );
}
