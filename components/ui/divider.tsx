"use client";

import { motion } from "motion/react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
  animate?: boolean;
  delay?: number;
}

export function Divider({
  className,
  animate = true,
  delay = 0,
}: DividerProps) {
  if (!animate) {
    return (
      <div
        aria-hidden="true"
        className={cn("h-px w-full bg-border", className)}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      className={cn("h-px w-full origin-left bg-border", className)}
    />
  );
}
