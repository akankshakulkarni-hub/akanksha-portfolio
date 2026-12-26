"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GitHubIcon } from "@/components/ui/social-icons";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface HomeWorkIndexProps {
  projects: Project[];
}

const CHAPTER_LABELS = [
  "Chapter 01 · Relational software",
  "Chapter 02 · Agentic systems",
  "Chapter 03 · Accessible interfaces",
] as const;

const ACCENT_DOT = ["bg-lime", "bg-coral", "bg-cobalt"] as const;
const ACCENT_TEXT = ["text-lime", "text-coral-ink", "text-cobalt"] as const;

/**
 * Curated three-chapter Selected Work narrative.
 * Replaces the oversized disconnected sticky preview with three cohesive,
 * scannable chapters connected by a subtle vertical rule — giving project
 * writing ~65% of the width and pairing each with a compact visual plate.
 */
export function HomeWorkIndex({ projects }: HomeWorkIndexProps) {
  if (projects.length === 0) return null;

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="border-b border-border bg-bg py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-lime">
              Selected work · 03
            </p>
            <h2
              id="selected-work-heading"
              className="text-display-section max-w-[20ch] text-fg"
            >
              Three builds across AI, software and civic UX.
            </h2>
          </div>

          <div className="flex max-w-[40ch] flex-col gap-3 md:items-end md:text-right">
            <p className="text-[15px] leading-[1.7] text-fg-muted">
              A sequence from structured backend engineering to multi-agent
              routing and multilingual accessibility.
            </p>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.12em] text-lime transition-colors hover:text-coral-ink"
            >
              <span>View all projects</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </header>

        {/* Three connected chapters */}
        <ol className="relative space-y-10 pl-7 sm:pl-10">
          {/* Continuous subtle vertical narrative connector */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[7px] top-6 w-px bg-gradient-to-b from-lime/45 via-coral/45 to-cobalt/45 sm:left-[9px]"
          />

          {projects.map((project, idx) => {
            const dotClass = ACCENT_DOT[idx] ?? "bg-coral";
            const textClass = ACCENT_TEXT[idx] ?? "text-coral-ink";
            const chapterLabel =
              CHAPTER_LABELS[idx] ?? `Chapter ${project.index}`;

            return (
              <motion.li
                key={project.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="relative"
              >
                {/* Chapter marker on the narrative spine */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[25px] top-7 h-2.5 w-2.5 rounded-full ring-4 ring-bg sm:-left-[35px]",
                    dotClass
                  )}
                />

                <article className="group grid items-center gap-7 rounded-[var(--radius-card)] border border-border bg-surface/45 p-6 transition-colors duration-300 hover:border-border-strong hover:bg-surface/75 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  {/* Written narrative (~65% width) */}
                  <div className="space-y-4 lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
                      <span className={cn("font-medium", textClass)}>
                        {chapterLabel}
                      </span>
                      <span className="text-ivory/30" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-fg-subtle">
                        {project.statusLabel}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-[1.6rem] font-bold leading-[1.18] tracking-[-0.025em] text-fg sm:text-[1.95rem]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="transition-colors hover:text-coral-ink"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      {project.subtitle && (
                        <p className="font-mono text-xs text-fg-subtle">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    <p className="max-w-[60ch] text-[15px] leading-[1.76] text-fg-muted">
                      {project.tagline}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[4px] border border-ivory/12 bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] leading-snug text-ivory/72"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span className="px-1 py-1 font-mono text-[11px] text-fg-subtle">
                            +{project.stack.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 border-t border-border/80 pt-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-2 font-mono text-xs font-medium text-ivory transition-colors hover:text-coral-ink"
                      >
                        <span>Read case study</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5"
                        />
                      </Link>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-lime"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Repository</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-lime underline-offset-4 hover:underline"
                        >
                          <span>Live app</span>
                          <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Compact, restrained visual plate (~35% width) */}
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`Open ${project.title} case study`}
                    className="block w-full lg:col-span-4"
                  >
                    {project.media?.[0] ? (
                      <div
                        className={cn(
                          "overflow-hidden rounded-[8px] border border-border-strong/70 p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5",
                          project.media[0].themeSurface === "light"
                            ? "bg-white"
                            : "bg-[#1a1d22]"
                        )}
                      >
                        <Image
                          src={project.media[0].src}
                          alt={project.media[0].alt}
                          width={project.media[0].width}
                          height={project.media[0].height}
                          sizes="(max-width: 1024px) 90vw, 320px"
                          className="h-[150px] w-full object-contain sm:h-[164px]"
                        />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "flex h-[164px] w-full flex-col justify-between overflow-hidden rounded-[8px] border p-5 transition-transform duration-300 group-hover:-translate-y-0.5",
                          idx === 0
                            ? "border-lime/35 bg-lime text-ink"
                            : "border-cobalt/40 bg-[#141a26] text-ivory"
                        )}
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                          <span className={idx === 0 ? "text-ink/70" : "text-lime"}>
                            {project.plate.code}
                          </span>
                          <span
                            className={cn(
                              "rounded-[3px] px-2 py-0.5 text-[9.5px] font-medium",
                              idx === 0
                                ? "bg-ink text-lime"
                                : "border border-ivory/15 bg-obsidian text-ivory/80"
                            )}
                          >
                            {project.statusLabel}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <p className="font-display text-2xl font-bold leading-[1.14] tracking-[-0.025em]">
                            {project.shortTitle}
                          </p>
                          <p
                            className={cn(
                              "truncate font-mono text-[11px] leading-snug",
                              idx === 0 ? "text-ink/75" : "text-ivory/65"
                            )}
                          >
                            {project.plate.annotations.slice(0, 2).join(" · ")}
                          </p>
                        </div>
                      </div>
                    )}
                  </Link>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
