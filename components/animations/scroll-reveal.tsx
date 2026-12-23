"use client";

import { motion } from "motion/react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  trigger?: "mount" | "view";
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 18,
  trigger = "view",
}: ScrollRevealProps) {
  if (trigger === "mount") {
    return (
      <motion.div
        className={cn(className)}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
