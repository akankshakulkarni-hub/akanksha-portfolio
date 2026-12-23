"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Tag } from "@/components/ui/tag";
import { EXPERIENCE_ITEMS } from "@/data/experience";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import type { ExperienceCategory } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const FILTERS: Array<"All" | ExperienceCategory> = [
  "All",
  "Internship",
  "Leadership",
  "Training",
];

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<"All" | ExperienceCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>("ev-forecasting");
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 70%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  const filtered =
    filter === "All"
      ? EXPERIENCE_ITEMS
      : EXPERIENCE_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="space-y-12">
      {/* Category distinction toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface/65 p-3 sm:flex-row sm:items-center sm:px-5">
        <div
          role="tablist"
          aria-label="Filter experience by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTERS.map((cat) => {
            const isSelected = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(cat)}
                className={cn(
                  "relative rounded-full px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors",
                  isSelected ? "text-midnight" : "text-fg-muted hover:text-fg"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="exp-filter-pill"
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-0 rounded-full bg-citrus"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
          Click any assignment or initiative to expand
        </p>
      </div>

      {/* Interactive Timeline */}
      <div ref={trackRef} className="relative pl-6 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-2 top-4 w-px bg-border sm:left-3"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: spineScale }}
          className="absolute bottom-4 left-2 top-4 w-[2px] origin-top bg-gradient-to-b from-cobalt via-coral to-citrus sm:left-3"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="space-y-12"
          >
            {filtered.map((item) => (
              <article
                key={item.id}
                className="relative rounded-3xl border border-border bg-surface/50 p-6 sm:p-9"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[23px] top-9 flex h-4 w-4 items-center justify-center rounded-full border-2 border-bg sm:-left-[35px]",
                    item.tone === "cobalt" && "bg-cobalt",
                    item.tone === "coral" && "bg-coral",
                    item.tone === "citrus" && "bg-citrus"
                  )}
                />

                <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-start">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag variant={item.tone} dot={item.status === "ongoing"}>
                        {item.statusLabel}
                      </Tag>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
                        {item.periodLabel}
                      </span>
                    </div>
                    <h2 className="font-editorial text-3xl leading-[1.06] text-fg sm:text-4xl">
                      {item.organization}
                    </h2>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">
                      {item.role}
                    </p>
                  </div>

                  {item.metrics && (
                    <div className="grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-3 md:max-w-md">
                      {item.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-border bg-bg/70 px-3.5 py-2.5"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-[0.09em] text-fg-subtle">
                            {metric.label}
                          </p>
                          <p className="mt-0.5 font-editorial text-xl leading-tight text-fg">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <p className="mt-6 max-w-[68ch] text-base leading-[1.75] text-fg-muted">
                  {item.summary}
                </p>

                {item.detailsNote && (
                  <p className="mt-4 border-l-2 border-border-strong pl-4 font-mono text-[10.5px] leading-relaxed text-fg-subtle">
                    {item.detailsNote}
                  </p>
                )}

                {/* Expandable assignment / initiative cards */}
                {item.assignments && item.assignments.length > 0 && (
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {item.assignments.map((sub) => {
                      const isOpen = expandedId === sub.id;
                      return (
                        <div
                          key={sub.id}
                          className={cn(
                            "overflow-hidden rounded-2xl border transition-colors",
                            isOpen
                              ? "border-cobalt/65 bg-bg/90 sm:col-span-2"
                              : "border-border bg-bg/50 hover:border-border-strong"
                          )}
                        >
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setExpandedId(isOpen ? null : sub.id)
                            }
                            className="flex w-full items-center justify-between gap-3 p-4 text-left"
                          >
                            <div className="space-y-1">
                              <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-cobalt-bright">
                                {sub.tag}
                              </span>
                              <span className="block font-editorial text-2xl leading-tight text-fg">
                                {sub.title}
                              </span>
                            </div>
                            <ChevronDown
                              aria-hidden="true"
                              className={cn(
                                "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                                isOpen && "rotate-180 text-citrus"
                              )}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.25,
                                  ease: EDITORIAL_EASE,
                                }}
                                className="overflow-hidden"
                              >
                                <div className="grid gap-5 border-t border-border px-5 py-5 sm:grid-cols-12">
                                  <div className="space-y-3 sm:col-span-8">
                                    <div>
                                      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg-subtle">
                                        Objective
                                      </p>
                                      <p className="mt-1 text-sm leading-relaxed text-fg">
                                        {sub.objective}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg-subtle">
                                        Approach
                                      </p>
                                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                                        {sub.approach}
                                      </p>
                                    </div>
                                    {sub.result && (
                                      <div className="rounded-xl border border-citrus/35 bg-citrus-soft px-3.5 py-2.5">
                                        <p className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-fg dark:text-citrus">
                                          Previously Reported Result
                                        </p>
                                        <p className="mt-0.5 text-sm text-fg">
                                          {sub.result}
                                        </p>
                                      </div>
                                    )}
                                    {sub.note && (
                                      <p className="font-mono text-[10px] text-fg-subtle">
                                        {sub.note}
                                      </p>
                                    )}
                                  </div>

                                  <div className="flex flex-col justify-between gap-4 sm:col-span-4">
                                    <div className="space-y-2">
                                      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg-subtle">
                                        Tools &amp; Focus
                                      </p>
                                      <div className="flex flex-wrap gap-1.5">
                                        {sub.tools.map((tool) => (
                                          <span
                                            key={tool}
                                            className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted"
                                          >
                                            {tool}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    {sub.link &&
                                      (sub.link.external ? (
                                        <a
                                          href={sub.link.href}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border-strong px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-cobalt hover:bg-cobalt-soft"
                                        >
                                          <span>{sub.link.label}</span>
                                          <ArrowUpRight className="h-3.5 w-3.5" />
                                        </a>
                                      ) : (
                                        <Link
                                          href={sub.link.href}
                                          className="inline-flex w-fit items-center gap-1.5 rounded-full bg-citrus px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-midnight"
                                        >
                                          <span>{sub.link.label}</span>
                                          <ArrowUpRight className="h-3.5 w-3.5" />
                                        </Link>
                                      ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
