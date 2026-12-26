import type { Transition } from "motion/react";

/**
 * Shared editorial motion language:
 * weighted departure, calm poised deceleration — never bouncy or frantic.
 */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
export const MICRO_EASE = [0.25, 0.1, 0.25, 1] as const;

export const EDITORIAL_TRANSITION: Transition = {
  duration: 0.75,
  ease: EDITORIAL_EASE,
};

export const REVEAL_TRANSITION: Transition = {
  duration: 0.65,
  ease: EDITORIAL_EASE,
};

export const MICRO_TRANSITION: Transition = {
  duration: 0.24,
  ease: MICRO_EASE,
};

export const EDITORIAL_SPRING: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.8,
};

/**
 * Always use `amount: 0` so elements trigger as soon as a single pixel enters
 * the viewport and never remain stuck invisible on fast scroll or short screens.
 */
export const VIEWPORT_ONCE = {
  once: true,
  amount: 0 as const,
};

export const STAGGER_STEP = 0.07;
