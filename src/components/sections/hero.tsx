"use client";

import { SITE } from "@/lib/site";
import { SOCIAL_LINKS } from "@/lib/social-links";
import { useMouseParallax } from "@/hooks/use-mouse-parallax";
import { MagneticButton } from "@/components/shared/magnetic-button";
import { TextReveal } from "@/components/shared/text-reveal";
import { CinematicOverlay } from "@/components/effects/cinematic-overlay";
import { loadCanvas } from "@/components/three/dynamic-canvas";
import { motion } from "framer-motion";
import { Download, Mail, Sparkles } from "lucide-react";

const HeroScene = loadCanvas(
  () => import("@/components/three/hero-scene").then((m) => ({ default: m.HeroScene })),
  "absolute inset-0 z-0 min-h-[100dvh]"
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: 0.55 + i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  const parallax = useMouseParallax(0.12);

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] overflow-hidden"
    >
      <div className="absolute inset-0 lg:left-[38%]">
        <HeroScene />
      </div>

      <CinematicOverlay />

      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_55%_45%_at_70%_50%,rgba(34,211,238,0.07),transparent_65%)]"
        aria-hidden
      />

      <div className="section-container relative z-10 flex min-h-[100dvh] flex-col items-start justify-center px-5 pb-24 pt-28 text-left sm:px-8 lg:px-10">
        <motion.div
          className="w-full max-w-2xl lg:max-w-[42rem]"
          style={{
            transform: `translate(${parallax.x}px, ${parallax.y}px)`,
          }}
        >
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-5 py-2.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span className="eyebrow text-cyan-300/90">Available for Opportunities</span>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
          </motion.div>

          <p className="font-display text-lg font-medium tracking-tight text-white/70 sm:text-xl md:text-2xl">
            <TextReveal text="Hi, I'm" delay={0.2} animateOnMount />
          </p>

          <h1 className="font-display mt-2 text-[clamp(2.75rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            <span className="gradient-text block">
              <TextReveal text="Naman Soni" delay={0.45} animateOnMount />
            </span>
          </h1>

          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8"
          >
            <p className="font-display text-lg font-medium tracking-tight text-cyan-200/90 sm:text-xl md:text-2xl md:leading-snug">
              Computer Science Engineering Student
              <span className="mx-3 text-white/20">·</span>
              SIRT Bhopal
              <span className="mx-3 hidden text-white/20 sm:inline">·</span>
              <span className="mt-1 block sm:mt-0 sm:inline">
                Web & Python Developer
              </span>
            </p>
          </motion.div>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="lead-text mt-8 max-w-xl text-balance"
          >
            Computer Science Engineering student at SIRT Bhopal with a strong interest in Web Development and emerging technologies, building practical frontend and full-stack web applications as well as Python-based projects.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects
            </MagneticButton>
            <MagneticButton
              href={SITE.resumeUrl}
              download={SITE.resumeDownloadName}
              variant="outline"
            >
              <Download size={16} />
              Download Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="glass">
              <Mail size={16} />
              Contact Me
            </MagneticButton>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-12 flex items-center gap-3"
          >
            <span className="eyebrow mr-2 text-white/30">Connect</span>
            {SOCIAL_LINKS.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/50 backdrop-blur-md transition-all duration-500 hover:border-cyan-400/40 hover:text-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.2)]"
                aria-label={social.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.08, duration: 0.6 }}
                whileHover={{ y: -3, scale: 1.05 }}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 hidden w-full max-w-2xl items-center gap-8 lg:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          {[
            { label: "Degree", value: "B.Tech CSE" },
            { label: "College", value: "SIRT Bhopal" },
            { label: "Location", value: "Bhopal, MP" },
          ].map((stat) => (
            <div key={stat.label} className="border-l border-white/10 pl-6">
              <p className="eyebrow text-white/35">{stat.label}</p>
              <p className="font-display mt-1 text-lg font-semibold text-white/90">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/35 transition-colors duration-500 hover:text-cyan-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        aria-label="Scroll to about"
      >
        <span className="eyebrow">Explore</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5"
        >
          <span className="h-2 w-1 rounded-full bg-cyan-400/80" />
        </motion.span>
      </motion.a>
    </section>
  );
}
