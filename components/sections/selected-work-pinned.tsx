"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Container } from "@/components/layout/container";
import { ProjectPlate } from "@/components/projects/project-plate";
import { EditorialLink } from "@/components/ui/editorial-link";
import { GitHubIcon } from "@/components/ui/social-icons";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface SelectedWorkPinnedProps {
  projects: Project[];
}

export function SelectedWorkPinned({ projects }: SelectedWorkPinnedProps) {
  const primaryProjects = projects.slice(0, 2);
  const secondaryProjects = projects.slice(2, 5);

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="bg-bg py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
              <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
              <span>02 / Selected Work</span>
            </p>
            <h2
              id="selected-work-heading"
              className="text-display-section max-w-3xl text-fg"
            >
              Featured systems across{" "}
              <em className="italic text-cobalt-bright">AI, software</em> &amp;
              data.
            </h2>
          </div>

          <EditorialLink href="/work" variant="ghost">
            Explore all 7 projects
          </EditorialLink>
        </div>

        {/* Two flagship spotlight showcases (alternating asymmetrical rows) */}
        <div className="mt-14 space-y-16 lg:space-y-24">
          {primaryProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <ScrollReveal
                key={project.slug}
                className="grid items-center gap-8 rounded-3xl border border-border bg-surface/55 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10"
              >
                <div
                  className={cn(
                    "lg:col-span-7",
                    reverse && "lg:order-2"
                  )}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="block transition-transform duration-500 ease-out hover:-translate-y-1"
                  >
                    <ProjectPlate
                      plate={project.plate}
                      title={project.shortTitle}
                      statusLabel={project.statusLabel}
                      aspect="hero"
                    />
                  </Link>
                </div>

                <div
                  className={cn(
                    "space-y-6 lg:col-span-5",
                    reverse && "lg:order-1"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag variant={project.plate.tone} dot>
                      Featured {project.index}
                    </Tag>
                    <Tag variant="subtle">{project.categoryLabel}</Tag>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-editorial text-4xl leading-[1.03] text-fg sm:text-[3rem]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors hover:text-cobalt-bright"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    {project.subtitle && (
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-sm leading-[1.7] text-fg-muted sm:text-base">
                    {project.tagline}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-bg/70 px-2.5 py-1 font-mono text-[10px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <EditorialLink href={`/work/${project.slug}`} variant="button">
                      Case Study
                    </EditorialLink>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-cobalt hover:bg-cobalt-soft"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Repository</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Secondary trio of verified projects */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {secondaryProjects.map((project, idx) => (
            <ScrollReveal
              key={project.slug}
              delay={idx * 0.06}
              className="group flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-border-strong hover:bg-surface"
            >
              <div className="space-y-4">
                <Link href={`/work/${project.slug}`} className="block">
                  <ProjectPlate
                    plate={project.plate}
                    title={project.shortTitle}
                    aspect="landscape"
                  />
                </Link>

                <div className="flex items-center justify-between gap-2">
                  <Tag variant={project.plate.tone}>{project.categoryLabel}</Tag>
                  <span className="font-mono text-[10px] text-fg-subtle tabular-nums">
                    {project.index}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl leading-[1.1] text-fg sm:text-[1.7rem]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors hover:text-cobalt-bright"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="line-clamp-3 text-sm leading-relaxed text-fg-muted">
                  {project.tagline}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <EditorialLink href={`/work/${project.slug}`}>
                  Case note
                </EditorialLink>
                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-citrus transition-opacity hover:opacity-80"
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
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle transition-colors hover:text-fg"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
