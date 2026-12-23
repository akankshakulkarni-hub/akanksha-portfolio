"use client";

import { motion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";

/**
 * Lightweight App Router transition shell.
 * Animates only opacity + subtle vertical transform, never interrupting native scroll
 * or keyboard focus. Automatically respects MotionConfig reducedMotion="user".
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
      className="flex flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
