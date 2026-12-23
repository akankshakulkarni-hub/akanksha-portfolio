"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Tag } from "@/components/ui/tag";
import { WORK_DOMAINS } from "@/data/site";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Interactive "What I Work Across" explorer.
 * Connects each discipline directly to verified projects and experience.
 */
export function WorkDomainsSection() {
  const [activeId, setActiveId] = useState(WORK_DOMAINS[0].id);
  const active =
    WORK_DOMAINS.find((d) => d.id === activeId) ?? WORK_DOMAINS[0];

  return (
    <section
      id="domains"
      aria-labelledby="domains-heading"
      className="border-y border-border bg-surface-alt py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
              <span className="h-2 w-2 rounded-full bg-coral" aria-hidden="true" />
              <span>03 / What I Work Across</span>
            </p>
            <h2 id="domains-heading" className="text-display-section text-fg">
              Disciplines connected by{" "}
              <em className="italic text-coral">real builds</em>.
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-fg-muted sm:text-base lg:col-span-5">
            Select any focus area to see the concrete projects, notebooks, and
            leadership experience backing it.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left selector rail */}
          <div
            role="tablist"
            aria-label="Work domains"
            className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {WORK_DOMAINS.map((domain) => {
              const isSelected = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(domain.id)}
                  className={cn(
                    "relative flex shrink-0 items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors lg:w-full lg:px-5 lg:py-4",
                    isSelected
                      ? "border-transparent text-fg"
                      : "border-border bg-bg/40 text-fg-muted hover:border-border-strong hover:text-fg"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="domain-active-card"
                      transition={EDITORIAL_SPRING}
                      className={cn(
                        "absolute inset-0 rounded-2xl border bg-surface",
                        domain.tone === "cobalt" && "border-cobalt/65",
                        domain.tone === "citrus" && "border-citrus/70",
                        domain.tone === "coral" && "border-coral/65"
                      )}
                    />
                  )}
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={cn(
                        "font-mono text-[10.5px] tabular-nums",
                        isSelected
                          ? domain.tone === "citrus"
                            ? "text-fg dark:text-citrus"
                            : domain.tone === "coral"
                              ? "text-coral"
                              : "text-cobalt-bright"
                          : "text-fg-subtle"
                      )}
                    >
                      {domain.index}
                    </span>
                    <span className="text-sm font-medium whitespace-nowrap lg:whitespace-normal">
                      {domain.shortTitle}
                    </span>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 hidden h-4 w-4 shrink-0 transition-transform lg:block",
                      isSelected
                        ? "translate-x-0.5 -translate-y-0.5 text-cobalt-bright"
                        : "text-fg-subtle"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right connected detail panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-border-strong bg-surface p-7 sm:p-10"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Tag variant={active.tone} dot>
                      Domain {active.index}
                    </Tag>
                    {active.connectedExperience && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.11em] text-fg-subtle">
                        {active.connectedExperience}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial text-3xl leading-[1.08] text-fg sm:text-4xl">
                    {active.title}
                  </h3>

                  <p className="max-w-[62ch] text-base leading-[1.7] text-fg-muted">
                    {active.description}
                  </p>

                  <ul className="space-y-2.5 border-t border-border pt-5">
                    {active.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-fg"
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                            active.tone === "citrus" && "bg-citrus",
                            active.tone === "coral" && "bg-coral",
                            active.tone === "cobalt" && "bg-cobalt"
                          )}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Connected real projects */}
                <div className="space-y-3 border-t border-border pt-6">
                  <p className="text-mono-label text-fg-subtle">
                    Connected Projects
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {active.connectedProjects.map((proj) => (
                      <Link
                        key={proj.href}
                        href={proj.href}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-bg/70 px-4 py-3 transition-colors hover:border-cobalt hover:bg-cobalt-soft"
                      >
                        <div>
                          <p className="text-sm font-medium text-fg">
                            {proj.label}
                          </p>
                          <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-fg-subtle">
                            {proj.note}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
