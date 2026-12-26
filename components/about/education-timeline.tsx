"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { EDUCATION_ITEMS } from "@/data/experience";
import { useChronologyProgress } from "@/hooks/use-chronology-progress";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked education chronology.
 * Starts strictly at 0 on page load, reverses cleanly on scroll-up, and uses
 * ONE consistent accent colour (coral) across the spine, nodes, and labels.
 */
export function EducationTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { spineScale, progressValue, reduceMotion } =
    useChronologyProgress(containerRef);

  const total = EDUCATION_ITEMS.length;

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-12">
      {/* Static neutral background track */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-3 top-2 w-px bg-border sm:left-4"
      />
      {/* Single-colour scroll-linked coral progress spine */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? { scaleY: 1 } : { scaleY: spineScale }}
        className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-coral sm:left-4"
      />

      <div className="space-y-8">
        {EDUCATION_ITEMS.map((edu, idx) => {
          const threshold =
            total <= 1 ? 0.12 : ((idx + 0.35) / total) * 0.85;
          const active = reduceMotion || progressValue >= threshold;

          return (
            <article
              key={edu.id}
              className={cn(
                "relative rounded-lg border bg-surface/60 p-6 transition-colors duration-300 sm:p-8",
                active
                  ? "border-coral/55 bg-surface shadow-[0_0_0_1px_rgba(255,98,66,0.12)]"
                  : "border-border"
              )}
            >
              {/* Single-colour timeline node dot */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-[39px]",
                  active
                    ? "scale-110 border-obsidian bg-coral shadow-[0_0_0_4px_rgba(255,98,66,0.18)]"
                    : "border-coral/60 bg-obsidian"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                    active ? "bg-obsidian" : "bg-coral/60"
                  )}
                />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="space-y-2">
                  <p className="font-mono text-[11px] text-coral-ink">
                    {edu.period} · {edu.location}
                  </p>
                  <h3 className="font-display text-2xl font-bold leading-[1.16] tracking-[-0.022em] text-fg sm:text-[1.75rem]">
                    {edu.institution}
                  </h3>
                  {edu.description && (
                    <p className="max-w-[54ch] text-[13px] leading-[1.6] text-fg-subtle">
                      {edu.description}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
                    {edu.credential}
                    {edu.board && (
                      <span className="ml-2 font-mono text-xs text-fg-subtle">
                        · Board: {edu.board}
                      </span>
                    )}
                  </p>
                </div>

                {edu.scoreLabel && (
                  <div
                    className={cn(
                      "shrink-0 rounded-xl border bg-bg/70 px-4 py-2.5 transition-colors duration-300 sm:text-right",
                      active ? "border-coral/40" : "border-border-strong"
                    )}
                  >
                    <p className="font-mono text-sm font-semibold text-fg tabular-nums">
                      {edu.scoreLabel}
                    </p>
                    {edu.note && (
                      <p className="font-mono text-[11px] text-fg-subtle">
                        {edu.note}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
