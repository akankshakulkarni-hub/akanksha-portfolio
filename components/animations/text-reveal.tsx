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
  duration = 0.72,
  trigger = "view",
}: TextRevealProps) {
  if (trigger === "mount") {
    return (
      <span className={cn("block overflow-hidden pb-[0.22em] pt-[0.06em] -mb-[0.16em]", className)}>
        <motion.span
          className="block will-change-transform"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  // Trigger IntersectionObserver on the stationary outer mask so the shifted
  // inner span never fails to intersect inside overflow:hidden containers.
  return (
    <motion.span
      className={cn("block overflow-hidden pb-[0.22em] pt-[0.06em] -mb-[0.16em]", className)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.span
        className="block will-change-transform"
        variants={{
          hidden: { y: "105%", opacity: 0 },
          visible: {
            y: "0%",
            opacity: 1,
            transition: { duration, delay, ease: EDITORIAL_EASE },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}
