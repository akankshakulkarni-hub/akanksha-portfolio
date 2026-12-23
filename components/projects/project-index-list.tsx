"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { ProjectPlate } from "@/components/projects/project-plate";
import { EditorialLink } from "@/components/ui/editorial-link";
import { GitHubIcon } from "@/components/ui/social-icons";
import { Tag } from "@/components/ui/tag";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import type { Discipline, Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const FILTERS: Array<"All" | Discipline> = [
  "All",
  "AI & Agents",
  "Full-Stack",
  "Data Science & ML",
  "Product & Community",
];

interface ProjectIndexListProps {
  projects: Project[];
}

export function ProjectIndexList({ projects }: ProjectIndexListProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | Discipline>("All");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.disciplines.includes(activeFilter));

  return (
    <div className="space-y-10">
      {/* Interactive toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface/65 p-3 sm:flex-row sm:items-center sm:px-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1"
        >
          {FILTERS.map((filter) => {
            const isSelected = filter === activeFilter;
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((p) => p.disciplines.includes(filter)).length;

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.11em] transition-colors",
                  isSelected
                    ? "text-midnight"
                    : "text-fg-muted hover:text-fg"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-0 rounded-full bg-citrus"
                  />
                )}
                <span className="relative z-10">{filter}</span>
                <span
                  className={cn(
                    "relative z-10 text-[9.5px] tabular-nums",
                    isSelected ? "text-midnight/70" : "text-fg-subtle"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-3 sm:justify-end sm:border-t-0 sm:pt-0">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-subtle tabular-nums">
            Showing {filtered.length} / {projects.length}
          </span>
          <div className="flex items-center rounded-full border border-border-strong bg-bg/70 p-0.5">
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                view === "grid"
                  ? "bg-cobalt text-paper"
                  : "text-fg-subtle hover:text-fg"
              )}
            >
              <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                view === "list"
                  ? "bg-cobalt text-paper"
                  : "text-fg-subtle hover:text-fg"
              )}
            >
              <List aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {view === "grid" ? (
          <motion.div
            key={`grid-${activeFilter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="grid gap-8 md:grid-cols-2"
          >
            {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: EDITORIAL_EASE,
                }}
                className="group flex flex-col justify-between gap-6 rounded-3xl border border-border bg-surface/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:bg-surface sm:p-6"
              >
                <div className="space-y-5">
                  <Link href={`/work/${project.slug}`} className="block">
                    <ProjectPlate
                      plate={project.plate}
                      title={project.shortTitle}
                      statusLabel={project.statusLabel}
                      aspect="landscape"
                    />
                  </Link>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag variant={project.plate.tone} dot>
                        {project.categoryLabel}
                      </Tag>
                      {project.featured && (
                        <Tag variant="subtle">Featured</Tag>
                      )}
                    </div>
                    <span className="font-mono text-[10.5px] text-fg-subtle tabular-nums">
                      {project.index} · {project.timelineLabel}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <h2 className="font-editorial text-3xl leading-[1.04] text-fg sm:text-[2.25rem]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-baseline gap-2 transition-colors hover:text-cobalt-bright"
                        >
                          <span>{project.title}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-citrus"
                          />
                        </Link>
                      </h2>
                      {project.subtitle && (
                        <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-subtle">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="text-sm leading-[1.7] text-fg-muted">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Stack pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-bg/70 px-2 py-0.5 font-mono text-[10px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 6 && (
                      <span className="rounded-md border border-border px-2 py-0.5 font-mono text-[10px] text-fg-subtle">
                        +{project.stack.length - 6}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <EditorialLink href={`/work/${project.slug}`}>
                    Open Case Study
                  </EditorialLink>
                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-citrus px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-midnight transition-opacity hover:opacity-90"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-cobalt hover:bg-cobalt-soft hover:text-fg"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
                        No public repo
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`list-${activeFilter}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-surface/40"
          >
            {filtered.map((project) => (
              <div
                key={project.slug}
                className="group grid items-center gap-4 p-5 transition-colors hover:bg-surface sm:px-7 md:grid-cols-12 md:gap-6"
              >
                <span className="font-mono text-xs text-cobalt-bright tabular-nums md:col-span-1">
                  {project.index}
                </span>

                <div className="space-y-1 md:col-span-4">
                  <h2 className="font-editorial text-2xl text-fg transition-colors group-hover:text-cobalt-bright sm:text-3xl">
                    <Link href={`/work/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="text-xs text-fg-subtle">
                    {project.contextLabel}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 md:col-span-4">
                  <Tag variant={project.plate.tone}>{project.categoryLabel}</Tag>
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-bg/70 px-2 py-0.5 font-mono text-[10px] text-fg-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-citrus px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.11em] text-midnight"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-citrus hover:bg-citrus hover:text-midnight"
                  >
                    <span>Study</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
