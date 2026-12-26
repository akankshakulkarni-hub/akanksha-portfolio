"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Maximize2, X } from "lucide-react";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import type { Project, ProjectMediaAsset } from "@/types/portfolio";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface CaseStudyShellProps {
  project: Project;
}

export function CaseStudyShell({ project }: CaseStudyShellProps) {
  const [activeSection, setActiveSection] = useState(
    project.sections[0]?.id ?? ""
  );
  const [openDeepDive, setOpenDeepDive] = useState<string | null>(
    project.deepDives?.[0]?.title ?? null
  );
  const [lightbox, setLightbox] = useState<ProjectMediaAsset | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const lightboxReturnFocusRef = useRef<HTMLElement | null>(null);

  // Scrollspy via IntersectionObserver
  useEffect(() => {
    const ids = project.sections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -60% 0px",
        threshold: [0.05, 0.25, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.sections]);

  // Lightbox: Escape close, focus handling and body scroll lock
  useEffect(() => {
    if (!lightbox) return;
    lightboxReturnFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(
      () => lightboxCloseRef.current?.focus(),
      50
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lightboxReturnFocusRef.current?.focus?.();
    };
  }, [lightbox]);

  const primaryDiagram = project.media?.find((m) => m.kind === "diagram");
  const outputGallery = project.media?.filter((m) => m.kind === "output") ?? [];

  return (
    <>
      {/* Mobile sticky chapter jump bar */}
      <nav
        aria-label="Jump to case study section"
        className="sticky top-[var(--header-height)] z-30 -mx-5 mb-8 overflow-x-auto border-y border-border bg-bg/92 px-5 py-2.5 backdrop-blur-md sm:-mx-8 sm:px-8 lg:hidden"
      >
        <div className="flex w-max items-center gap-2">
          {project.sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "whitespace-nowrap border px-3 py-1.5 font-mono text-[11px] transition-colors",
                  isActive
                    ? "border-ember bg-ember text-ink"
                    : "border-border text-fg-muted hover:border-border-strong hover:text-fg"
                )}
              >
                {section.index} {section.heading.split(" ")[0]}
              </a>
            );
          })}
        </div>
      </nav>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Desktop sticky outline with live scrollspy */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="space-y-8 lg:sticky lg:top-[108px]">
            <nav aria-label="Case study outline" className="space-y-4">
              <p className="text-mono-label text-fg-subtle">On this page</p>
              <ol className="relative space-y-1 border-l border-border pl-4">
                {project.sections.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <li key={section.id} className="relative">
                      {isActive && (
                        <motion.span
                          layoutId="case-study-scrollspy"
                          transition={EDITORIAL_SPRING}
                          className="absolute -left-[17px] bottom-1 top-1 w-[2px] bg-vermilion"
                        />
                      )}
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveSection(section.id)}
                        className={cn(
                          "flex items-baseline gap-3 py-2 text-sm transition-colors",
                          isActive
                            ? "font-medium text-fg"
                            : "text-fg-subtle hover:text-fg"
                        )}
                      >
                        <span
                          className={cn(
                            "font-mono text-[10.5px] tabular-nums",
                            isActive ? "text-vermilion" : "text-fg-subtle"
                          )}
                        >
                          {section.index}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {project.outcomeNote && (
              <div className="space-y-2 border-l-2 border-vermilion/50 bg-surface-alt/60 p-5">
                {project.disclosureLabel && (
                  <p className="font-mono text-[11px] font-medium text-fg-subtle">
                    {project.disclosureLabel}
                  </p>
                )}
                <p className="text-xs leading-relaxed text-fg-muted">
                  {project.outcomeNote}
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* Main product story */}
        <div className="min-w-0 space-y-14 lg:col-span-8">
          <p className="break-words font-display text-2xl leading-[1.28] text-fg sm:text-3xl">
            {project.tagline}
          </p>

          {/* Key highlights band */}
          {project.highlights.length > 0 && (
            <div className="min-w-0 rounded-lg border border-border bg-surface/60 p-6">
              <p className="mb-4 font-mono text-[11px] font-medium text-lime">
                Highlights
              </p>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-fg"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bottle"
                    />
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Narrative sections */}
          {project.sections.map((section) => {
            const showRealDiagram =
              section.id === "architecture" && Boolean(primaryDiagram);
            const showInteractiveArch =
              section.id === "architecture" && !primaryDiagram;
            const showOutputs =
              section.id === "implementation" && outputGallery.length > 0;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 space-y-5 border-t border-border pt-10"
              >
                <p className="text-mono-label text-vermilion tabular-nums">
                  Section {section.index}
                </p>
                <h2 className="font-display text-3xl text-fg sm:text-4xl">
                  {section.heading}
                </h2>
                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="max-w-[65ch] break-words text-base leading-[1.78] text-fg-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-3 border-l-2 border-vermilion/60 pl-5 pt-2">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="max-w-[62ch] break-words text-sm leading-relaxed text-fg sm:text-base"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Repository workflow diagram (RelayDesk) */}
                {showRealDiagram && primaryDiagram && (
                  <figure className="pt-4">
                    <button
                      type="button"
                      onClick={() => setLightbox(primaryDiagram)}
                      className="group relative block w-full overflow-hidden rounded-lg border border-border-strong bg-white p-4 text-left transition-transform hover:-translate-y-0.5 sm:p-6"
                    >
                      <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-[3px] bg-ink/90 px-3 py-1 font-mono text-[11px] text-ivory opacity-90 transition-opacity group-hover:opacity-100">
                        <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        Expand
                      </span>
                      <div className="mx-auto max-w-[560px]">
                        <Image
                          src={primaryDiagram.src}
                          alt={primaryDiagram.alt}
                          width={primaryDiagram.width}
                          height={primaryDiagram.height}
                          className="h-auto w-full object-contain"
                          priority
                        />
                      </div>
                    </button>
                    <figcaption className="mt-3 font-mono text-xs leading-relaxed text-fg-subtle">
                      {primaryDiagram.caption}
                    </figcaption>
                  </figure>
                )}

                {/* Interactive architecture diagram for other projects */}
                {showInteractiveArch && (
                  <div className="pt-4">
                    <ArchitectureDiagram slug={project.slug} />
                  </div>
                )}

                {/* Real execution screenshots (RelayDesk) */}
                {showOutputs && (
                  <div className="grid gap-4 pt-4">
                    {outputGallery.map((shot) => (
                      <figure key={shot.src} className="space-y-2">
                        <button
                          type="button"
                          onClick={() => setLightbox(shot)}
                          className="group relative block w-full overflow-hidden rounded-lg border border-border-strong bg-[#1e1e1e] p-2 text-left transition-colors hover:border-vermilion"
                        >
                          <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-[3px] bg-ink/90 px-2.5 py-1 font-mono text-[11px] text-ivory">
                            <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                            Zoom
                          </span>
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            className="h-auto w-full rounded-md object-contain"
                          />
                        </button>
                        <figcaption className="font-mono text-xs text-fg-subtle">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {/* Expandable technical deep dives */}
          {project.deepDives && project.deepDives.length > 0 && (
            <section className="space-y-4 border-t border-border pt-10">
              <p className="font-mono text-xs text-fg-subtle">
                Technical notes
              </p>
              <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface/40">
                {project.deepDives.map((dive) => {
                  const isOpen = openDeepDive === dive.title;
                  return (
                    <div key={dive.title}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenDeepDive(isOpen ? null : dive.title)
                        }
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface sm:px-6"
                      >
                        <div>
                          <p className="font-sans text-sm font-semibold text-fg">
                            {dive.title}
                          </p>
                          <p className="font-mono text-xs text-fg-subtle">
                            {dive.subtitle}
                          </p>
                        </div>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200",
                            isOpen && "rotate-180 text-vermilion"
                          )}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-2 border-t border-border bg-bg/50 px-6 py-4 text-sm leading-relaxed text-fg-muted">
                              {dive.details.map((line) => (
                                <li key={line} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-vermilion"
                                  />
                                  <span className="min-w-0 break-words">{line}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Mobile note */}
          {project.outcomeNote && (
            <div className="space-y-2 border-l-2 border-vermilion/50 bg-surface-alt/60 p-5 lg:hidden">
              {project.disclosureLabel && (
                <p className="font-mono text-[11px] font-medium text-fg-subtle">
                  {project.disclosureLabel}
                </p>
              )}
              <p className="break-words text-xs leading-relaxed text-fg-muted">
                {project.outcomeNote}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              ref={lightboxCloseRef}
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close expanded view"
              className="fixed right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-paper/30 bg-ink text-paper transition-colors hover:border-vermilion-on-ink hover:text-vermilion-on-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "max-h-[88vh] max-w-5xl overflow-auto rounded-lg border border-paper/20 p-4 sm:p-6",
                lightbox.themeSurface === "light" ? "bg-white" : "bg-[#1e1e1e]"
              )}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                width={lightbox.width}
                height={lightbox.height}
                className="h-auto w-full object-contain"
              />
              <p
                className={cn(
                  "mt-3 font-mono text-[11px]",
                  lightbox.themeSurface === "light"
                    ? "text-ink/70"
                    : "text-paper/75"
                )}
              >
                {lightbox.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
