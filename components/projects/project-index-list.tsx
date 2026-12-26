"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectPlate } from "@/components/projects/project-plate";
import { EditorialLink } from "@/components/ui/editorial-link";
import { GitHubIcon } from "@/components/ui/social-icons";
import { Tag } from "@/components/ui/tag";
import { PROJECT_PLACEHOLDERS } from "@/data/projects";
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

function filterProjects(projects: Project[], filter: "All" | Discipline) {
  return filter === "All"
    ? projects
    : projects.filter((project) => project.disciplines.includes(filter));
}

/**
 * Work archive: a curved, perspective shelf for desktop and a snap-scrolling
 * record strip on smaller screens. All content still lives in data/projects.ts.
 */
export function ProjectIndexList({ projects }: ProjectIndexListProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | Discipline>("All");
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");

  const filtered = filterProjects(projects, activeFilter);
  const activeIndex = Math.max(
    0,
    filtered.findIndex((project) => project.slug === activeSlug)
  );
  const active = filtered[activeIndex] ?? filtered[0];

  const handleFilter = (filter: "All" | Discipline) => {
    setActiveFilter(filter);
    const next = filterProjects(projects, filter);
    if (next.length > 0) setActiveSlug(next[0].slug);
  };

  const shiftActive = (delta: number) => {
    const next = filtered[activeIndex + delta];
    if (next) setActiveSlug(next.slug);
  };

  const handleShelfKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      shiftActive(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      shiftActive(1);
    }
  };

  if (!active) return null;

  return (
    <div className="space-y-8">
      {/* Archive toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-surface/65 p-3 sm:flex-row sm:items-center sm:px-4">
        <div
          role="tablist"
          aria-label="Filter project archive by discipline"
          className="flex flex-wrap items-center gap-1"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            const count = filterProjects(projects, filter).length;

            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilter(filter)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 px-2.5 py-2 font-mono text-[10.5px] transition-colors",
                  isSelected ? "text-fg" : "text-fg-muted hover:text-fg"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="work-filter-rule"
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-x-2 bottom-0 h-[2px] bg-vermilion"
                  />
                )}
                <span className="relative z-10">{filter}</span>
                <span
                  className={cn(
                    "relative z-10 text-[9.5px] tabular-nums",
                    isSelected ? "text-vermilion" : "text-fg-subtle"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-3 font-mono text-[10px] text-fg-subtle sm:justify-end sm:border-t-0 sm:pt-0">
          <span>Archive records {String(filtered.length).padStart(2, "0")}</span>
          <span className="hidden tabular-nums sm:inline">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(filtered.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Desktop: curved perspective shelf */}
      <div className="hidden lg:block">
        <div className="relative rounded-xl border border-border bg-surface-alt/55 px-4 pb-4 pt-5">
          <div className="mb-1 flex items-center justify-between px-3 font-mono text-[10px] text-fg-subtle">
            <span className="text-fg">Shelf view</span>
            <span>Use ← → keys to move through the archive</span>
          </div>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Interactive project shelf"
            tabIndex={0}
            onKeyDown={handleShelfKeyDown}
            className="relative h-[450px] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-vermilion xl:h-[480px]"
          >
            {/* Curved shelf rails */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-8 left-1/2 h-24 w-[78%] -translate-x-1/2 rounded-[100%] border-b border-border-strong"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-1/2 h-24 w-[64%] -translate-x-1/2 rounded-[100%] border-b border-dashed border-border"
            />

            <div className="relative h-full w-full [perspective:1700px]">
              {filtered.map((project, index) => {
                const offset = index - activeIndex;
                const distance = Math.abs(offset);
                const isActive = offset === 0;
                const isVisible = distance <= 1;

                const plate = (
                  <ProjectPlate
                    plate={project.plate}
                    title={project.shortTitle}
                    statusLabel={project.statusLabel}
                    aspect="landscape"
                  />
                );

                return (
                  <div
                    key={project.slug}
                    aria-hidden={!isVisible}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        x: `${offset * 68}%`,
                        z: distance * -170,
                        rotateY: offset * -17,
                        scale: isActive ? 1 : 0.94,
                        opacity: isVisible ? (isActive ? 1 : 0.62) : 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 34,
                        mass: 0.9,
                        opacity: { duration: 0.28, ease: EDITORIAL_EASE },
                      }}
                      style={{
                        zIndex: 20 - distance,
                        transformStyle: "preserve-3d",
                      }}
                      className={cn(
                        "w-[min(42vw,480px)]",
                        isVisible ? "pointer-events-auto" : "pointer-events-none"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-xl border bg-surface p-2.5 shadow-2xl transition-colors duration-300",
                          isActive
                            ? "border-border-strong shadow-black/25"
                            : "border-border shadow-black/10"
                        )}
                      >
                        <div className="flex items-center justify-between px-2 pb-2 pt-0.5 font-mono text-[9.5px] text-fg-subtle">
                          <span>
                            {project.plate.code} · {project.index} /{" "}
                            {String(projects.length).padStart(2, "0")}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                project.plate.tone === "bottle" && "bg-bottle",
                                project.plate.tone === "ink" && "bg-ink",
                                project.plate.tone === "vermilion" && "bg-vermilion"
                              )}
                            />
                            {isActive ? "On the shelf" : "Neighbour"}
                          </span>
                        </div>

                        {isActive ? (
                          <Link
                            href={`/work/${project.slug}`}
                            aria-label={`Open ${project.title} case study`}
                            className="block"
                          >
                            {plate}
                          </Link>
                        ) : isVisible ? (
                          <button
                            type="button"
                            onClick={() => setActiveSlug(project.slug)}
                            aria-label={`Bring ${project.title} to the centre of the shelf`}
                            className="block w-full text-left"
                          >
                            {plate}
                          </button>
                        ) : (
                          plate
                        )}

                        <div className="flex items-end justify-between gap-3 px-2 pb-1 pt-3">
                          <div className="min-w-0">
                            <p className="truncate font-display text-2xl leading-none text-fg">
                              {project.title}
                            </p>
                            <p className="mt-1.5 truncate font-mono text-[9.5px] text-fg-subtle">
                              {project.categoryLabel}
                            </p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg-muted"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shelf transport controls */}
          <div className="mt-2 flex items-center justify-between gap-4 border-t border-border px-3 pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => shiftActive(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous project on shelf"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg transition-colors hover:border-vermilion hover:bg-vermilion-soft disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              </button>
              <span className="min-w-[92px] text-center font-mono text-[10px] text-fg-muted tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")} · {active.plate.code}
              </span>
              <button
                type="button"
                onClick={() => shiftActive(1)}
                disabled={activeIndex === filtered.length - 1}
                aria-label="Next project on shelf"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg transition-colors hover:border-vermilion hover:bg-vermilion-soft disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1">
              {filtered.map((project, index) => (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => setActiveSlug(project.slug)}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={cn(
                    "px-1.5 py-1 font-mono text-[10px] tabular-nums transition-colors",
                    index === activeIndex
                      ? "font-medium text-vermilion underline decoration-vermilion underline-offset-4"
                      : "text-fg-subtle hover:text-fg"
                  )}
                >
                  {project.index}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active record details */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="mt-6 grid gap-8 rounded-xl border border-border bg-surface/55 p-7 lg:grid-cols-12 lg:p-9"
          >
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Tag variant={active.plate.tone} dot>
                  {active.categoryLabel}
                </Tag>
                <span className="font-mono text-[10px] text-fg-subtle">
                  {active.contextLabel}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-4xl leading-[1.02] text-fg xl:text-[2.9rem]">
                  {active.title}
                </h2>
                {active.subtitle && (
                  <p className="font-mono text-[10.5px] text-vermilion">
                    {active.subtitle}
                  </p>
                )}
              </div>

              <p className="max-w-[66ch] text-base leading-[1.75] text-fg-muted">
                {active.tagline}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-border pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <dl className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-mono-label text-fg-subtle">Role</dt>
                  <dd className="mt-1.5 text-sm text-fg">{active.roleLabel}</dd>
                </div>
                <div>
                  <dt className="text-mono-label text-fg-subtle">Timeline</dt>
                  <dd className="mt-1.5 text-sm text-fg">
                    {active.timelineLabel}
                  </dd>
                </div>
              </dl>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <EditorialLink href={`/work/${active.slug}`} variant="button">
                    Open case study
                  </EditorialLink>
                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] bg-vermilion px-4 py-2.5 font-mono text-[10px] font-medium text-paper transition-colors hover:bg-ink"
                    >
                      <span>Live demo</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {active.repoUrl && (
                    <a
                      href={active.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-border-strong px-4 py-2.5 font-mono text-[10px] text-fg transition-colors hover:border-vermilion hover:bg-vermilion-soft"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repository</span>
                    </a>
                  )}
                </div>

                <p className="font-mono text-[9.5px] text-fg-subtle">
                  {active.media && active.media.length > 0
                    ? "Repository screenshots in case study"
                    : `Schematic preview · ${PROJECT_PLACEHOLDERS.screenshot}`}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile + tablet alternative: snap-scrolling record cards */}
      <div className="space-y-4 lg:hidden">
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between gap-5 rounded-lg border border-border bg-surface/55 p-4 sm:w-[62vw] sm:max-w-[420px]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-[9.5px] text-fg-subtle">
                  <span>
                    {project.plate.code} · {project.index} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <span>{project.statusLabel}</span>
                </div>

                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`Open ${project.title} case study`}
                  className="block"
                >
                  <ProjectPlate
                    plate={project.plate}
                    title={project.shortTitle}
                    statusLabel={project.statusLabel}
                    aspect="landscape"
                  />
                </Link>

                <div className="space-y-2.5 px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag variant={project.plate.tone} dot>
                      {project.categoryLabel}
                    </Tag>
                  </div>
                  <h2 className="font-display text-3xl leading-[1.05] text-fg">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-vermilion"
                    >
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-[1.7] text-fg-muted">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-1 pt-4">
                <EditorialLink href={`/work/${project.slug}`}>
                  Open case study
                </EditorialLink>
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] bg-vermilion px-3 py-1.5 font-mono text-[10px] font-medium text-paper"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg-muted transition-colors hover:border-vermilion hover:text-fg"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="font-mono text-[9.5px] text-fg-subtle">
                      No public repo
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="font-mono text-[10px] text-fg-subtle">
          Swipe sideways through the record shelf →
        </p>
      </div>
    </div>
  );
}
