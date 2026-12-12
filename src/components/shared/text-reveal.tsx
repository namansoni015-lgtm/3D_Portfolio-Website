"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
  once?: boolean;
  /** Use on hero — animates on mount instead of scroll */
  animateOnMount?: boolean;
}

export function TextReveal({
  text,
  className,
  delay = 0,
  as: Tag = "span",
  once = true,
  animateOnMount = false,
}: TextRevealProps) {
  const words = text.split(" ");

  return (
    <Tag className={cn("overflow-hidden", className)}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-1">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0, rotateX: 35 }}
            {...(animateOnMount
              ? {
                  animate: { y: 0, opacity: 1, rotateX: 0 },
                }
              : {
                  whileInView: { y: 0, opacity: 1, rotateX: 0 },
                  viewport: { once, margin: "-40px" },
                })}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
