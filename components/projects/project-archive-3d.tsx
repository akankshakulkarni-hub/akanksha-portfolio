"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/social-icons";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectArchive3DProps {
  projects: Project[];
  compactHeader?: boolean;
}

const COVER_TONE = {
  vermilion: {
    bg: "bg-coral",
    fg: "text-ink",
    spine: "bg-[#d94d35]",
    tag: "bg-ink text-ivory",
    accent: "text-ink",
  },
  coral: {
    bg: "bg-coral",
    fg: "text-ink",
    spine: "bg-[#d94d35]",
    tag: "bg-ink text-ivory",
    accent: "text-ink",
  },
  bottle: {
    bg: "bg-lime",
    fg: "text-ink",
    spine: "bg-[#b6c64e]",
    tag: "bg-ink text-lime",
    accent: "text-ink",
  },
  ink: {
    bg: "bg-ink",
    fg: "text-ivory",
    spine: "bg-[#0d0d0b]",
    tag: "bg-coral text-ink",
    accent: "text-lime",
  },
} as const;

function ArchiveCoverArt({ project }: { project: Project }) {
  const realThumb = project.media?.[0];
  if (realThumb) {
    return (
      <div
        className={cn(
          "relative flex h-36 w-full items-center justify-center overflow-hidden rounded-[4px] border border-ink/15 p-2 sm:h-44",
          realThumb.themeSurface === "light" ? "bg-white" : "bg-[#1e1e1e]"
        )}
      >
        <Image
          src={realThumb.src}
          alt={realThumb.alt}
          width={realThumb.width}
          height={realThumb.height}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  // Honest abstract editorial cassette/sleeve motif (no fake screenshots!)
  return (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-[4px] border border-current/20 bg-current/5 p-3 sm:h-44">
      <div className="flex items-center justify-between font-mono text-[9px] opacity-70">
        <span>{project.plate.code}</span>
        <span>{project.statusLabel}</span>
      </div>
      <div className="my-auto flex flex-col gap-1.5">
        {project.stack.slice(0, 3).map((tech, i) => (
          <div key={tech} className="flex items-center gap-2">
            <span
              className="h-[2px] bg-current opacity-60"
              style={{ width: `${56 - i * 14}%` }}
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[9.5px] opacity-85">
              {tech}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-current/15 pt-2 font-mono text-[8.5px] opacity-65">
        <span>{project.categoryLabel}</span>
        <span className="tabular-nums">REC {project.index}</span>
      </div>
    </div>
  );
}

export function ProjectArchive3D({
  projects,
  compactHeader = false,
}: ProjectArchive3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dragState = useRef<{
    startX: number;
    pointerId: number;
    dragging: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const wheelLock = useRef(0);
  const reduceMotion = useReducedMotion();

  // Subtle pointer tilt on active cover
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 24 });
  const activeRotateX = useTransform(smoothTiltY, [-0.5, 0.5], [7, -7]);
  const activeRotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const total = projects.length;
  const active = projects[activeIndex] ?? projects[0];

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + total) % total);
    },
    [total]
  );

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (detailProject) {
        if (event.key === "Escape") {
          event.preventDefault();
          setDetailProject(null);
          return;
        }
        if (event.key === "Tab") {
          const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          if (focusables && focusables.length > 0) {
            const list = Array.from(focusables);
            const first = list[0];
            const last = list[list.length - 1];
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }
        }
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName ?? "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

      const stage = stageRef.current;
      const focusInside =
        Boolean(stage && document.activeElement && stage.contains(document.activeElement)) ||
        document.activeElement === stage;
      if (!focusInside) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (
        event.key === "Enter" &&
        !target?.closest("button, a, [role='button']")
      ) {
        event.preventDefault();
        setDetailProject(active);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, detailProject, step]);

  // Focus management + scroll lock while the detail sheet is open
  useEffect(() => {
    if (!detailProject) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [detailProject]);

  // Native non-passive wheel listener so horizontal / Shift+wheel is handled
  // without hijacking normal vertical page scroll
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const onWheel = (event: WheelEvent) => {
      if (detailProject) return;
      const isHorizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const isShiftWheel = event.shiftKey && Math.abs(event.deltaY) > 6;
      if (!isHorizontal && !isShiftWheel) return;

      event.preventDefault();
      const now = Date.now();
      if (now - wheelLock.current < 260) return;
      wheelLock.current = now;

      const delta = isHorizontal ? event.deltaX : event.deltaY;
      if (delta > 6) step(1);
      else if (delta < -6) step(-1);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [detailProject, step]);

  // Drag / finger scrub handlers
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragState.current = {
      startX: event.clientX,
      pointerId: event.pointerId,
      dragging: false,
    };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag || drag.dragging) return;
    if (Math.abs(event.clientX - drag.startX) > 12) {
      drag.dragging = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Pointer capture is a progressive enhancement.
      }
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current;
    if (!drag) return;
    const dx = event.clientX - drag.startX;
    dragState.current = null;

    if (drag.dragging) {
      try {
        event.currentTarget.releasePointerCapture(drag.pointerId);
      } catch {
        // Ignore if capture was not granted.
      }
    }

    if (Math.abs(dx) > 42) {
      suppressClickRef.current = true;
      step(dx < 0 ? 1 : -1);
    }
  };

  const handlePointerCancel = () => {
    dragState.current = null;
  };

  const handleStageClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  // Circular offset so the shelf wraps smoothly around the selected cover
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handleActivePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  if (!active) return null;

  return (
    <div className="space-y-10">
      {/* Header row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-medium text-coral-ink">
            Shelf index · 01–0{total}
          </p>
          {compactHeader ? (
            <h2 className="text-display-section text-fg">
              Seven builds on one shelf.
            </h2>
          ) : (
            <p className="max-w-[52ch] text-sm leading-relaxed text-fg-muted">
              Drag horizontally, use arrow keys, scroll sideways, or click any
              record. Press Enter or click the active cover to inspect it.
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-strong bg-surface text-fg transition-colors hover:border-ember hover:bg-ember hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[56px] text-center font-mono text-xs text-fg-muted tabular-nums">
            {active.index} / 0{total}
          </span>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-strong bg-surface text-fg transition-colors hover:border-ember hover:bg-ember hover:text-ink"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Curved 3D VHS Shelf Stage */}
      <div
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project archive 3D shelf. Use Left and Right arrow keys to browse and Enter to open details."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClickCapture={handleStageClickCapture}
        className="archive-stage relative mx-auto h-[410px] w-full cursor-grab touch-pan-y select-none overflow-hidden rounded-[var(--radius-panel)] border border-ivory/15 bg-ink py-8 outline-none focus-visible:ring-2 focus-visible:ring-coral active:cursor-grabbing sm:h-[460px]"
      >
        {/* Subtle floor horizon line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-10 h-px bg-gradient-to-r from-transparent via-ivory/20 to-transparent"
        />

        <div className="archive-shelf relative flex h-full w-full items-center justify-center">
          {projects.map((project, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);
            const isActive = offset === 0;
            const visible = isMobile ? abs <= 1 : abs <= 3;
            const tone = COVER_TONE[project.plate.tone];

            const spacing = isMobile ? 195 : 225;
            const translateX = offset * spacing;
            const translateZ = isActive ? 130 : -abs * 115;
            const rotateY = offset === 0 ? 0 : offset > 0 ? -Math.min(40, abs * 22) : Math.min(40, abs * 22);
            const scale = isActive ? 1.02 : Math.max(0.74, 1 - abs * 0.11);
            const opacity = visible ? (isActive ? 1 : Math.max(0.32, 0.9 - abs * 0.24)) : 0;

            return (
              <motion.div
                key={project.slug}
                initial={false}
                animate={{
                  x: translateX,
                  z: translateZ,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0.15 }
                    : { type: "spring", stiffness: 210, damping: 28, mass: 0.9 }
                }
                style={{
                  zIndex: 20 - abs,
                  pointerEvents: visible ? "auto" : "none",
                  transformStyle: "preserve-3d",
                }}
                aria-hidden={!visible || undefined}
                className="absolute w-[230px] sm:w-[272px]"
              >
                <motion.div
                  onPointerMove={isActive ? handleActivePointerMove : undefined}
                  onPointerLeave={isActive ? resetTilt : undefined}
                  style={
                    isActive && !reduceMotion
                      ? { rotateX: activeRotateX, rotateY: activeRotateY }
                      : undefined
                  }
                  whileHover={
                    isActive && !reduceMotion ? { y: -6 } : undefined
                  }
                  transition={EDITORIAL_SPRING}
                >
                  <button
                    type="button"
                    tabIndex={visible ? 0 : -1}
                    aria-label={
                      isActive
                        ? `Open ${project.title} details`
                        : `Select ${project.title}`
                    }
                    onClick={() => {
                      if (isActive) {
                        setDetailProject(project);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    className={cn(
                      "group relative flex w-full flex-col justify-between gap-4 overflow-hidden rounded-[6px] border border-ink/25 p-4 text-left shadow-[0_24px_56px_rgba(0,0,0,0.52)] transition-shadow sm:p-5",
                      tone.bg,
                      tone.fg,
                      isActive && "ring-1 ring-ivory/40"
                    )}
                  >
                    {/* Left VHS cassette spine illusion */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-1.5 opacity-80",
                        tone.spine
                      )}
                    />

                    {/* Depth darkening scrim on non-selected records */}
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-ink/28"
                      />
                    )}

                    <div className="relative z-10 flex items-center justify-between gap-2 pl-1">
                      <span className="font-mono text-[11px] font-medium tabular-nums opacity-85">
                        {project.index}
                      </span>
                      <span
                        className={cn(
                          "rounded-[3px] px-2 py-0.5 font-mono text-[9.5px] font-medium",
                          tone.tag
                        )}
                      >
                        {project.categoryLabel}
                      </span>
                    </div>

                    <div className="relative z-10 pl-1">
                      <ArchiveCoverArt project={project} />
                    </div>

                    <div className="relative z-10 space-y-1 pl-1">
                      <p className="font-display text-2xl font-bold leading-[1.14] tracking-[-0.022em]">
                        {project.title}
                      </p>
                      <p className="truncate font-mono text-[11px] leading-snug opacity-80">
                        {isActive ? "Click or press Enter to open" : project.subtitle ?? project.categoryLabel}
                      </p>
                    </div>
                  </button>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Masked active caption strip */}
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-8 md:flex-row md:items-end">
        <div className="space-y-2 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="space-y-2"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-medium text-coral-ink tabular-nums">
                  {active.index}
                </span>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-fg sm:text-4xl">
                  {active.title}
                </h3>
              </div>
              <p className="max-w-[60ch] text-sm leading-relaxed text-fg-muted sm:text-base">
                {active.tagline}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDetailProject(active)}
            className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-ember px-4 py-2.5 font-mono text-[12px] font-medium text-ink transition-colors hover:bg-acid"
          >
            <span>View details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <Link
            href={`/work/${active.slug}`}
            className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-4 py-2.5 font-mono text-[12px] text-fg transition-colors hover:border-ember hover:bg-ember-soft hover:text-ember"
          >
            <span>Case study</span>
          </Link>
        </div>
      </div>

      {/* 01–07 Timeline Ruler */}
      <div
        role="group"
        aria-label="Project archive timeline"
        className="grid grid-cols-7 gap-1 sm:gap-2"
      >
        {projects.map((project, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={project.slug}
              type="button"
              aria-pressed={isSelected}
              aria-label={`Show ${project.title}`}
              onClick={() => setActiveIndex(idx)}
              className="group relative flex flex-col items-start gap-2 rounded-[4px] py-2 text-left transition-colors"
            >
              <span className="relative block h-[3px] w-full bg-border">
                {isSelected && (
                  <motion.span
                    layoutId="archive-ruler-active"
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-0 bg-coral"
                  />
                )}
              </span>
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums transition-colors",
                  isSelected
                    ? "font-medium text-coral-ink"
                    : "text-fg-subtle group-hover:text-fg"
                )}
              >
                {project.index}
              </span>
              <span
                className={cn(
                  "hidden truncate text-xs font-medium lg:block lg:w-full",
                  isSelected ? "text-fg" : "text-fg-subtle group-hover:text-fg"
                )}
              >
                {project.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* All records quick list */}
      <div className="pt-4">
        <p className="mb-3 font-mono text-[11px] text-fg-subtle">
          All records
        </p>
        <ul className="divide-y divide-border border-y border-border">
          {projects.map((project, idx) => (
            <li key={project.slug}>
              <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 sm:flex-nowrap">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setDetailProject(project);
                  }}
                  className="group flex items-baseline gap-4 text-left"
                >
                  <span className="font-mono text-xs text-coral-ink tabular-nums">
                    {project.index}
                  </span>
                  <span className="font-display text-xl font-bold text-fg transition-colors group-hover:text-ember">
                    {project.title}
                  </span>
                  <span className="hidden font-mono text-[11px] text-fg-subtle sm:inline">
                    {project.categoryLabel}
                  </span>
                </button>
                <div className="ml-auto flex shrink-0 items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] font-medium text-ember underline underline-offset-4 hover:text-ivory"
                    >
                      Live
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="text-fg-subtle transition-colors hover:text-fg"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-fg hover:text-ember"
                  >
                    <span>Study</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Spatial clip-path Detail Sheet */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${detailProject.title} project details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/82 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 1,
                      clipPath: "inset(38% 32% 38% 32% round 12px)",
                    }
              }
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 10px)" }
              }
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      clipPath: "inset(36% 30% 36% 30% round 12px)",
                    }
              }
              transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[10px] border border-border-strong bg-surface text-fg shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
            >
              <div className="sticky top-0 z-20 flex justify-end border-b border-border bg-surface/95 px-4 py-3 backdrop-blur-sm sm:px-6">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setDetailProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-border-strong bg-surface-alt text-fg transition-colors hover:border-ember hover:bg-ember hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-7 p-5 pt-6 sm:p-9 sm:pt-7">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-[3px] border border-lime/30 bg-lime-soft px-2 py-0.5 font-mono text-[11px] text-lime tabular-nums">
                      REC {detailProject.index}
                    </span>
                    <span className="font-mono text-[11px] text-fg-subtle">
                      {detailProject.categoryLabel}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-extrabold leading-[1] tracking-[-0.035em] text-fg sm:text-4xl">
                    {detailProject.title}
                  </h2>
                  {detailProject.subtitle && (
                    <p className="font-mono text-xs text-coral-ink">
                      {detailProject.subtitle}
                    </p>
                  )}
                </div>

                <p className="max-w-[64ch] text-base leading-[1.7] text-fg-muted sm:text-lg">
                  {detailProject.tagline}
                </p>

                {/* Genuine preview media if available */}
                {detailProject.media && detailProject.media.length > 0 && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {detailProject.media.slice(0, 2).map((asset) => (
                      <figure
                        key={asset.src}
                        className={cn(
                          "overflow-hidden rounded-[6px] border border-border-strong p-3",
                          asset.themeSurface === "light"
                            ? "bg-white"
                            : "bg-[#1e1e1e]"
                        )}
                      >
                        <Image
                          src={asset.src}
                          alt={asset.alt}
                          width={asset.width}
                          height={asset.height}
                          className="h-auto w-full object-contain"
                        />
                      </figure>
                    ))}
                  </div>
                )}

                <div className="space-y-3 border-t border-border pt-6">
                  <p className="font-mono text-[11px] text-fg-subtle">
                    Tech stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {detailProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[4px] border border-border bg-surface-alt px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {detailProject.outcomeNote && (
                  <p className="rounded-[6px] border border-coral/35 bg-coral-soft px-4 py-3 text-xs leading-relaxed text-fg">
                    {detailProject.outcomeNote}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
                  <Link
                    href={`/work/${detailProject.slug}`}
                    className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-ember px-5 py-2.5 font-mono text-[12px] font-medium text-ink transition-colors hover:bg-acid"
                  >
                    <span>Open full case study</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {detailProject.liveUrl && (
                    <a
                      href={detailProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-acid px-5 py-2.5 font-mono text-[12px] font-medium text-ink transition-colors hover:bg-ember"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {detailProject.repoUrl && (
                    <a
                      href={detailProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-4 py-2.5 font-mono text-[12px] text-fg transition-colors hover:border-ember hover:bg-ember-soft hover:text-ember"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
