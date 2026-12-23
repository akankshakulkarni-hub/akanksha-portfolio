"use client";

import { motion } from "motion/react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  /** Use "mount" for above-the-fold hero headlines, "view" for scrolled sections */
  trigger?: "mount" | "view";
}

export function TextReveal({
  children,
  className,
  delay = 0,
  duration = 0.8,
  trigger = "view",
}: TextRevealProps) {
  return (
    <span className={cn("block overflow-hidden pb-[0.06em]", className)}>
      {trigger === "mount" ? (
        <motion.span
          className="block will-change-transform"
          initial={{ y: "108%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block will-change-transform"
          initial={{ y: "108%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}
