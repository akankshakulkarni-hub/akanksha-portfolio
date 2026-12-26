"use client";

import { useEffect, useState, type RefObject } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * Scroll-linked chronology progress anchored to a true 0 initial state.
 *
 * Unlike Framer Motion's default `offset: ["start 80%", "end 65%"]`, which
 * renders ~50% complete at scrollY = 0 on short pages where the timeline
 * starts above the fold, this hook measures actual document geometry:
 * - Below-the-fold track: starts at 0 when the top crosses 78% of viewport height.
 * - Above-the-fold track: starts strictly at 0 at scrollY = 0 and progresses
 *   smoothly to 1 across the page's actual scrollable range.
 *
 * Also returns reactive `progressValue` (0..1) so individual timeline nodes
 * activate strictly when the single-colour spine reaches them — reversing
 * cleanly when scrolling back up.
 */
export function useChronologyProgress(trackRef: RefObject<HTMLElement | null>) {
  const reduceMotion = useReducedMotion();
  const rawProgress = useMotionValue(reduceMotion ? 1 : 0);
  const spineScale = useSpring(rawProgress, {
    stiffness: 190,
    damping: 32,
    mass: 0.35,
  });
  const [progressValue, setProgressValue] = useState(reduceMotion ? 1 : 0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    if (reduceMotion) {
      rawProgress.set(1);
      return;
    }

    let rafId = 0;

    const compute = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = window.innerHeight || 800;
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const maxScroll = Math.max(0, docHeight - vh);
      const rect = el.getBoundingClientRect();
      const docTop = rect.top + scrollY;
      const trackHeight = rect.height || 1;

      // Anchor 0 strictly at scrollY=0 when the timeline is already on screen
      const thresholdTop = docTop - vh * 0.78;
      const startY = Math.max(0, thresholdTop);

      // End cleanly as the track finishes scrolling through view, never exceeding maxScroll
      const idealEnd = docTop + trackHeight - vh * 0.42;
      const endY =
        maxScroll <= startY + 24
          ? startY + 1
          : Math.min(maxScroll, Math.max(startY + 140, idealEnd));

      let p: number;
      if (maxScroll <= 12) {
        // Non-scrollable ultra-tall viewport: start cleanly at 0 rather than half-drawn
        p = 0;
      } else {
        p = (scrollY - startY) / (endY - startY);
        p = Math.max(0, Math.min(1, p));
      }

      rawProgress.set(p);
      setProgressValue(p);
    };

    const schedule = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        compute();
      });
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const ro = new ResizeObserver(schedule);
    ro.observe(el);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
    };
  }, [rawProgress, reduceMotion, trackRef]);

  return {
    spineScale,
    progressValue: reduceMotion ? 1 : progressValue,
    reduceMotion,
  };
}
