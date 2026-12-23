"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2 } from "lucide-react";
import { THESIS_PILLARS } from "@/data/site";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const PILLAR_ICONS = {
  ai: BrainCircuit,
  software: Code2,
  business: BriefcaseBusiness,
};

const PILLAR_PREVIEW_META = {
  ai: {
    status: "LangGraph · RAG",
    lines: ["Intent Classification", "4 Specialized Agents + Memory", "Human Approval Gate"],
  },
  software: {
    status: "Full-Stack · SQL",
    lines: ["BCNF PostgreSQL Schema", "JWT / bcrypt Auth + Roles", "Simulated Socket.io Updates"],
  },
  business: {
    status: "Product · Trade-Offs",
    lines: ["Real-World Problem Framing", "Transparent System Boundaries", "Cross-Disciplinary Collaboration"],
  },
};

export function HeroSystemWidget() {
  const [activeId, setActiveId] = useState<"ai" | "software" | "business">("ai");
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 180, damping: 24 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(x * 12);
    rawY.set(y * 10);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const activePillar =
    THESIS_PILLARS.find((p) => p.id === activeId) ?? THESIS_PILLARS[0];
  const preview = PILLAR_PREVIEW_META[activePillar.id];

  const toneBadge =
    activePillar.tone === "citrus"
      ? "bg-citrus text-midnight"
      : activePillar.tone === "coral"
        ? "bg-coral text-midnight"
        : "bg-cobalt text-paper";

  const toneBorder =
    activePillar.tone === "citrus"
      ? "border-citrus/50"
      : activePillar.tone === "coral"
        ? "border-coral/50"
        : "border-cobalt/55";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full"
    >
      {/* Back depth layer (subtle offset architectural frame) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-3xl border border-cobalt/30 bg-cobalt/10 sm:block"
      />

      <motion.div
        style={reduceMotion ? undefined : { x: springX, y: springY }}
        className="relative overflow-hidden rounded-3xl border border-border-strong bg-midnight p-5 text-paper shadow-2xl shadow-black/30 sm:p-7"
      >
        <div
          aria-hidden="true"
          className="dot-grid-light pointer-events-none absolute inset-0 opacity-40"
        />

        {/* Top header strip */}
        <div className="relative z-10 flex items-center justify-between border-b border-paper/12 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper/80">
              System Intersection
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/50">
            Interactive Model
          </span>
        </div>

        {/* 3 connected pillar selector nodes */}
        <div className="relative z-10 my-5">
          {/* Connecting baseline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-1/2 hidden h-px -translate-y-1/2 bg-paper/15 sm:block"
          />

          <div
            role="tablist"
            aria-label="Explore connected disciplines"
            className="grid grid-cols-3 gap-2.5"
          >
            {THESIS_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id];
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(pillar.id)}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  className={cn(
                    "relative flex flex-col items-start gap-2 rounded-2xl border p-3.5 text-left transition-colors sm:p-4",
                    isSelected
                      ? "border-transparent text-paper"
                      : "border-paper/12 bg-paper/[0.04] text-paper/65 hover:border-paper/25 hover:text-paper"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero-pillar-active"
                      transition={EDITORIAL_SPRING}
                      className={cn(
                        "absolute inset-0 rounded-2xl border bg-[#1b2438]",
                        pillar.tone === "citrus" && "border-citrus/70",
                        pillar.tone === "coral" && "border-coral/70",
                        pillar.tone === "cobalt" && "border-cobalt/80"
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-xl",
                      pillar.tone === "citrus" && "bg-citrus/20 text-citrus",
                      pillar.tone === "coral" && "bg-coral/20 text-coral",
                      pillar.tone === "cobalt" && "bg-cobalt/25 text-[#9ca8ff]"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="relative z-10">
                    <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-paper/50">
                      {pillar.index}
                    </span>
                    <span className="block text-sm font-semibold">
                      {pillar.shortLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active layered output panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className={cn(
              "relative z-10 space-y-4 rounded-2xl border bg-[#161e30] p-5",
              toneBorder
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em]",
                  toneBadge
                )}
              >
                {preview.status}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/45">
                {activePillar.title}
              </span>
            </div>

            <p className="font-editorial text-2xl leading-[1.12] text-paper sm:text-[1.7rem]">
              {activePillar.headline}
            </p>

            <ul className="space-y-1.5 border-t border-paper/10 pt-3">
              {preview.lines.map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-2.5 font-mono text-[10.5px] text-paper/75"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      activePillar.tone === "citrus" && "bg-citrus",
                      activePillar.tone === "coral" && "bg-coral",
                      activePillar.tone === "cobalt" && "bg-cobalt-bright"
                    )}
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <Link
              href={`/work/${activePillar.linkedProjectSlug}`}
              className="group inline-flex items-center gap-1.5 pt-1 font-mono text-[10.5px] uppercase tracking-[0.13em] text-citrus transition-opacity hover:opacity-85"
            >
              <span>Inspect: {activePillar.linkedProjectLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Footer metadata */}
        <div className="relative z-10 mt-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.12em] text-paper/45">
          <span>Click or hover any pillar</span>
          <span>VIT Chennai · 2024–2028</span>
        </div>
      </motion.div>
    </div>
  );
}
