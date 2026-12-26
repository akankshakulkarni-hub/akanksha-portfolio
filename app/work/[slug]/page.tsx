import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { CaseStudyShell } from "@/components/projects/case-study-shell";
import { ProjectPlate } from "@/components/projects/project-plate";
import { GitHubIcon } from "@/components/ui/social-icons";
import { Tag } from "@/components/ui/tag";
import {
  getNextProject,
  getProjectBySlug,
  PROJECTS,
} from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Case Study" };
  return {
    title: project.subtitle ? `${project.title} — ${project.subtitle}` : project.title,
    description: project.tagline,
  };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <article className="bg-obsidian py-12 text-fg sm:py-20 lg:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 font-mono text-xs text-fg-muted transition-colors hover:text-ember"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
            />
            <span>Back to the archive</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-ember px-4 py-2 font-mono text-xs font-medium text-ink transition-colors hover:bg-acid"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-strong bg-surface px-4 py-2 font-mono text-xs text-fg transition-colors hover:border-ember hover:bg-ember-soft"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {!project.repoUrl && (
              <span className="inline-flex w-fit shrink-0 items-center rounded-[3px] border border-border bg-surface-alt px-2.5 py-1 font-mono text-[11px] text-fg-subtle">
                No public repository
              </span>
            )}
          </div>
        </div>

        <header className="space-y-7 border-b border-border pb-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <Tag variant={project.plate.tone} dot>
              {project.statusLabel}
            </Tag>
            <Tag variant="subtle">{project.categoryLabel}</Tag>
            <span className="font-mono text-xs text-fg-subtle">
              {project.index} / {String(PROJECTS.length).padStart(2, "0")} ·{" "}
              {project.contextLabel}
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-display-hero text-fg">
              <TextReveal trigger="mount" delay={0.06}>
                {project.title}
              </TextReveal>
            </h1>
            {project.subtitle && (
              <p className="font-mono text-xs text-vermilion">
                {project.subtitle}
              </p>
            )}
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 md:grid-cols-4">
            <div className="space-y-1.5">
              <dt className="text-mono-label text-fg-subtle">Role</dt>
              <dd className="text-sm text-fg">{project.roleLabel}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-mono-label text-fg-subtle">Timeline</dt>
              <dd className="text-sm text-fg">{project.timelineLabel}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-mono-label text-fg-subtle">Categories</dt>
              <dd className="text-sm text-fg">
                {project.disciplines.join(", ")}
              </dd>
            </div>
            <div className="space-y-1.5">
              <dt className="text-mono-label text-fg-subtle">Stack</dt>
              <dd className="text-sm text-fg">
                {project.stack.slice(0, 6).join(" · ")}
                {project.stack.length > 6 ? ` +${project.stack.length - 6}` : ""}
              </dd>
            </div>
          </dl>
        </header>

        <ScrollReveal delay={0.12} className="my-12 space-y-3 sm:my-16">
          <ProjectPlate
            plate={project.plate}
            title={project.shortTitle}
            statusLabel={project.statusLabel}
            aspect="wide"
          />
          <p className="font-mono text-xs leading-relaxed text-fg-subtle">
            {project.media && project.media.length > 0
              ? `Repository visuals · ${project.media.length} asset${project.media.length > 1 ? "s" : ""}`
              : "Architecture overview based on the project stack."}
          </p>
        </ScrollReveal>

        <CaseStudyShell project={project} />

        <footer className="mt-24 border-t border-border pt-12">
          <p className="text-mono-label text-fg-subtle">Next in the archive</p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group mt-4 flex flex-wrap items-center justify-between gap-6 rounded-xl border border-border bg-surface/60 p-8 transition-colors hover:border-ember hover:bg-surface sm:p-10"
          >
            <div className="space-y-1.5">
              <span className="font-mono text-xs text-vermilion tabular-nums">
                {nextProject.index} · {nextProject.categoryLabel}
              </span>
              <p className="font-display text-2xl font-bold tracking-[-0.025em] text-fg transition-colors group-hover:text-ember sm:text-4xl">
                {nextProject.title}
              </p>
              {nextProject.subtitle && (
                <p className="text-sm text-fg-muted">{nextProject.subtitle}</p>
              )}
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </span>
          </Link>
        </footer>
      </Container>
    </article>
  );
}
