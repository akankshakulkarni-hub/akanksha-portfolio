"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCE_ITEMS } from "@/data/experience";
import { useChronologyProgress } from "@/hooks/use-chronology-progress";
import { cn } from "@/lib/utils";

const INTERNSHIP_SKILLS = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "Forecasting",
  "Clustering",
  "Computer Vision",
];

/**
 * Concise reverse-chronological interactive timeline.
 * Uses ONE consistent accent colour (coral) across the connecting spine,
 * nodes, labels, and active states. Starts strictly at 0 on initial load
 * and progresses cleanly with scroll position in both directions.
 */
export function ExperienceTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { spineScale, progressValue, reduceMotion } =
    useChronologyProgress(trackRef);

  const internships = EXPERIENCE_ITEMS.filter(
    (item) => item.category === "Internship"
  );
  const certification = CERTIFICATIONS[0];
  const totalNodes = internships.length + (certification ? 1 : 0);

  const isNodeActive = (index: number) => {
    if (reduceMotion) return true;
    const threshold = totalNodes <= 1 ? 0.15 : (index + 0.35) / totalNodes;
    return progressValue >= Math.min(0.85, threshold * 0.85);
  };

  return (
    <div ref={trackRef} className="relative pl-7 sm:pl-12">
      {/* Static neutral hairline track */}
      <div
        aria-hidden="true"
        className="absolute bottom-3 left-2.5 top-3 w-px bg-border sm:left-4"
      />
      {/* Single-colour scroll-linked coral progress spine (starts at 0) */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? { scaleY: 1 } : { scaleY: spineScale }}
        className="absolute bottom-3 left-2.5 top-3 w-[2px] origin-top bg-coral sm:left-4"
      />

      <div className="space-y-8">
        {internships.map((internship, idx) => {
          const active = isNodeActive(idx);
          return (
            <article
              key={internship.id}
              className={cn(
                "relative rounded-[var(--radius-card)] border bg-surface p-6 transition-colors duration-300 sm:p-8",
                active
                  ? "border-coral/55 shadow-[0_0_0_1px_rgba(255,98,66,0.12)]"
                  : "border-border-strong"
              )}
            >
              {/* Single-colour timeline node */}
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

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-[4px] border border-coral/35 bg-coral-soft px-2.5 py-1 font-mono text-[11px] font-medium text-coral-ink">
                      Internship
                    </span>
                    <span className="font-mono text-xs text-fg-subtle tabular-nums">
                      {internship.periodLabel}
                    </span>
                  </div>
                  <h2 className="font-display text-[clamp(1.5rem,2.3vw,2rem)] font-bold leading-[1.16] tracking-[-0.022em] text-fg">
                    {internship.organization}
                  </h2>
                  {internship.organizationNote && (
                    <p className="max-w-[54ch] text-[13px] leading-[1.6] text-fg-subtle">
                      {internship.organizationNote.before}
                      <span className="font-medium text-fg/85">
                        {internship.organizationNote.emphasis}
                      </span>
                      {internship.organizationNote.after}
                    </p>
                  )}
                  <p className="font-mono text-xs text-coral-ink">
                    {internship.role}
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.78] text-fg-muted">
                Worked across supervised forecasting, customer segmentation,
                computer vision and sequence modelling workflows, as well as an
                end-to-end energy-data analysis pipeline. Gained hands-on
                exposure to comparing baselines cleanly, structuring
                reproducible notebooks, and interpreting model trade-offs beyond
                surface accuracy.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {INTERNSHIP_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className={cn(
                      "rounded-[4px] border bg-obsidian px-2.5 py-1 font-mono text-[11px] transition-colors duration-300",
                      active
                        ? "border-coral/30 text-fg"
                        : "border-border text-fg-muted"
                    )}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}

        {/* IBM Certification record */}
        {certification && (() => {
          const certActive = isNodeActive(internships.length);
          const certHref = certification.credentialUrl;
          return (
            <article
              className={cn(
                "relative rounded-[var(--radius-card)] border bg-surface-alt p-6 transition-colors duration-300 sm:p-8",
                certActive ? "border-coral/55" : "border-border-strong"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-[39px]",
                  certActive
                    ? "scale-110 border-obsidian bg-coral shadow-[0_0_0_4px_rgba(255,98,66,0.18)]"
                    : "border-coral/60 bg-obsidian"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                    certActive ? "bg-obsidian" : "bg-coral/60"
                  )}
                />
              </span>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="font-display text-xl font-bold leading-[1.16] tracking-[-0.02em] text-fg sm:text-2xl">
                  {certHref ? (
                    <a
                      href={certHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-coral-ink"
                    >
                      {certification.title}
                    </a>
                  ) : (
                    certification.title
                  )}
                </h2>

                {certHref && (
                  <a
                    href={certHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-fit shrink-0 items-center gap-1.5 rounded-[var(--radius-control)] border border-border-strong px-4 py-2 font-mono text-xs font-medium text-ivory transition-colors hover:border-coral hover:text-coral-ink"
                  >
                    <span>View certificate</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                )}
              </div>
            </article>
          );
        })()}
      </div>
    </div>
  );
}
