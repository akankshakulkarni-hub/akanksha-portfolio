"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EDUCATION_ITEMS } from "@/data/experience";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";

export function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 70%"],
  });

  const spineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12">
      {/* Static background track */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-3 top-2 w-px bg-border sm:left-4"
      />
      {/* Scroll-linked animated Cobalt-to-Citrus progress spine */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: spineScale }}
        className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-cobalt via-citrus to-coral sm:left-4"
      />

      <div className="space-y-8">
        {EDUCATION_ITEMS.map((edu, idx) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.5,
              delay: idx * 0.08,
              ease: EDITORIAL_EASE,
            }}
            className="relative rounded-2xl border border-border bg-surface/55 p-6 transition-colors hover:border-border-strong hover:bg-surface sm:p-8"
          >
            {/* Timeline node dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-bg bg-cobalt sm:-left-[39px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-citrus" />
            </span>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-cobalt-bright">
                  {edu.period} · {edu.location}
                </p>
                <h3 className="font-editorial text-3xl leading-[1.1] text-fg">
                  {edu.institution}
                </h3>
                <p className="text-sm text-fg-muted sm:text-base">
                  {edu.credential}
                </p>
              </div>

              {edu.scoreLabel && (
                <div className="shrink-0 rounded-xl border border-border-strong bg-bg/70 px-4 py-2.5 sm:text-right">
                  <p className="font-mono text-sm font-semibold text-fg tabular-nums">
                    {edu.scoreLabel}
                  </p>
                  {edu.note && (
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.09em] text-fg-subtle">
                      {edu.note}
                    </p>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
