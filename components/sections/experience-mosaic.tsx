"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/container";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MosaicTile =
  | {
      id: string;
      kind: "stat";
      figure: string;
      label: string;
      sub: string;
      surface: "ink" | "coral" | "lime" | "paper";
    }
  | {
      id: string;
      kind: "statement";
      title: string;
      meta: string;
      surface: "ink" | "coral" | "lime" | "paper";
    }
  | {
      id: string;
      kind: "image";
      src: string;
      alt: string;
      caption: string;
      width: number;
      height: number;
      bg: string;
    };

const COL_1: MosaicTile[] = [
  {
    id: "ev-r2",
    kind: "stat",
    figure: "0.89",
    label: "EV forecast R²",
    sub: "Experimental forecasting notebook",
    surface: "lime",
  },
  {
    id: "relay-diagram",
    kind: "image",
    src: "/projects/relaydesk/WORKFLOW_DIAGRAM_CUSTOMER_SUPPORT.png",
    alt: "RelayDesk LangGraph customer support workflow diagram",
    caption: "RelayDesk · LangGraph flow",
    width: 836,
    height: 887,
    bg: "bg-white",
  },
  {
    id: "folio-tile",
    kind: "statement",
    title: "BCNF PostgreSQL & simulated 5s ticks",
    meta: "FolioAI · Full-Stack",
    surface: "ink",
  },
];

const COL_2: MosaicTile[] = [
  {
    id: "ml-notebooks",
    kind: "statement",
    title: "Forecasting, vision & sequence notebooks",
    meta: "Data Science Internship · May–Jul 2026",
    surface: "coral",
  },
  {
    id: "cifar-stat",
    kind: "stat",
    figure: "72%",
    label: "CIFAR-10 CNN",
    sub: "vs. ~42% ANN baseline",
    surface: "paper",
  },
  {
    id: "hitl-img",
    kind: "image",
    src: "/projects/relaydesk/human-in-the-loop.png",
    alt: "RelayDesk human approval terminal output for CUST_9088",
    caption: "RelayDesk · HITL approval",
    width: 1442,
    height: 545,
    bg: "bg-[#1e1e1e]",
  },
  {
    id: "smart-grid",
    kind: "statement",
    title: "Smart Grid Optimization",
    meta: "London Smart Meters · 27 sections",
    surface: "ink",
  },
];

const COL_3: MosaicTile[] = [
  {
    id: "mnist-stat",
    kind: "stat",
    figure: "-89%",
    label: "MNIST MSE drop",
    sub: "Denoising autoencoder notebook",
    surface: "ink",
  },
  {
    id: "mic-tile",
    kind: "statement",
    title: "MIC VIT Chennai",
    meta: "Events Head & Board · 2025–Present",
    surface: "paper",
  },
  {
    id: "memory-img",
    kind: "image",
    src: "/projects/relaydesk/memory_recall_agent.png",
    alt: "RelayDesk memory recall agent output",
    caption: "RelayDesk · SQLite memory",
    width: 1432,
    height: 467,
    bg: "bg-[#1e1e1e]",
  },
  {
    id: "bhasha-tile",
    kind: "statement",
    title: "11 languages + NumericGuard",
    meta: "RuralSafe Bhasha Bridge",
    surface: "lime",
  },
];

const SURFACE_CLASSES = {
  ink: "bg-surface-alt text-ivory border border-border-strong",
  coral: "bg-ember text-ink border border-ember",
  lime: "bg-acid text-ink border border-acid/80",
  paper: "bg-surface text-fg border border-border-strong",
};

function MosaicCard({
  tile,
  compact = false,
}: {
  tile: MosaicTile;
  compact?: boolean;
}) {
  if (tile.kind === "image") {
    return (
      <figure
        className={cn(
          "overflow-hidden rounded-[6px] border border-border-strong",
          tile.bg,
          compact && "w-[230px] shrink-0"
        )}
      >
        <div className="p-2.5">
          <Image
            src={tile.src}
            alt={tile.alt}
            width={tile.width}
            height={tile.height}
            className="h-auto w-full object-contain"
          />
        </div>
        <figcaption className="border-t border-border bg-surface-alt px-3 py-2 font-mono text-[11px] text-fg-muted">
          {tile.caption}
        </figcaption>
      </figure>
    );
  }

  if (tile.kind === "stat") {
    return (
      <div
        className={cn(
          "flex flex-col justify-between gap-6 rounded-[6px] p-5",
          SURFACE_CLASSES[tile.surface],
          compact && "w-[215px] shrink-0"
        )}
      >
        <p className="font-mono text-[11px] opacity-75">{tile.label}</p>
        <div>
          <p className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] tabular-nums">
            {tile.figure}
          </p>
          <p className="mt-2.5 font-mono text-[11px] leading-snug opacity-75">
            {tile.sub}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col justify-between gap-5 rounded-[6px] p-5",
        SURFACE_CLASSES[tile.surface],
        compact && "w-[225px] shrink-0"
      )}
    >
      <p className="font-display text-2xl font-bold leading-[1.06] tracking-[-0.025em]">
        {tile.title}
      </p>
      <p className="font-mono text-[11px] leading-snug opacity-75">
        {tile.meta}
      </p>
    </div>
  );
}

function MovingColumn({
  tiles,
  directionClass,
  className,
}: {
  tiles: MosaicTile[];
  directionClass: "mosaic-col-up" | "mosaic-col-down" | "mosaic-col-up-slow";
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div className={cn("flex flex-col", directionClass)}>
        {/* Primary copy */}
        <div className="flex flex-col gap-4 pb-4">
          {tiles.map((tile) => (
            <MosaicCard key={tile.id} tile={tile} />
          ))}
        </div>
        {/* Seamless duplicate */}
        <div aria-hidden="true" className="flex flex-col gap-4 pb-4">
          {tiles.map((tile) => (
            <MosaicCard key={`${tile.id}-dup`} tile={tile} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceMosaic({
  immediate = false,
}: {
  immediate?: boolean;
}) {
  const mobileTiles = [...COL_1, ...COL_2.slice(0, 2), ...COL_3.slice(0, 2)];

  const entranceProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: VIEWPORT_ONCE };

  return (
    <section
      id="experience-mosaic"
      aria-labelledby="mosaic-heading"
      className="mosaic-group relative overflow-x-clip border-b border-border bg-bg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-grid-lines opacity-35" />
        <div className="absolute -left-[8%] top-[8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,92,53,0.12),transparent_64%)]" />
        <div className="absolute -right-[6%] bottom-[4%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(215,227,106,0.07),transparent_64%)]" />
      </div>

      <Container className="relative py-20 lg:py-0">
        <div className="grid items-center gap-12 lg:min-h-[680px] lg:grid-cols-12 lg:gap-12">
          {/* Left editorial headline */}
          <motion.div
            {...entranceProps}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
            className="space-y-7 lg:col-span-5 lg:py-20"
          >
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EDITORIAL_EASE },
                },
              }}
              className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-coral"
            >
              Across the work
            </motion.p>

            <h2
              id="mosaic-heading"
              className="font-display text-[clamp(1.85rem,2.9vw,2.6rem)] font-bold leading-[1.14] tracking-[-0.025em] text-fg"
            >
              {["Measured in", "notebooks.", "Built as", "systems."].map(
                (line, idx) => (
                  <span key={line} className="block overflow-hidden pb-[0.2em] pt-[0.04em] -mb-[0.14em]">
                    <motion.span
                      className={cn(
                        "block",
                        idx === 3 && "text-coral"
                      )}
                      variants={{
                        hidden: { y: "104%", opacity: 0 },
                        visible: {
                          y: "0%",
                          opacity: 1,
                          transition: { duration: 0.65, ease: EDITORIAL_EASE },
                        },
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                )
              )}
            </h2>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: EDITORIAL_EASE },
                },
              }}
              className="space-y-4"
            >
              <p className="max-w-[44ch] text-[15px] leading-[1.75] text-fg-muted">
                Practical work spanning forecasting, vision baselines,
                multi-agent orchestration, relational databases and student
                team coordination. Notebook metrics are shown with their real
                context, separate from production claims.
              </p>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EDITORIAL_EASE },
                },
              }}
              className="pt-1"
            >
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-ember px-5 py-2.5 font-mono text-xs font-medium text-ink transition-colors hover:bg-acid"
              >
                <span>Open experience record</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right desktop/tablet continuous vertical mosaic */}
          <div className="relative hidden h-[680px] overflow-hidden md:grid md:grid-cols-2 md:gap-4 lg:col-span-7 lg:grid-cols-3">
            {/* Soft edge masks blending into the obsidian ground */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-bg to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-bg to-transparent"
            />

            <MovingColumn tiles={COL_1} directionClass="mosaic-col-up" />
            <MovingColumn tiles={COL_2} directionClass="mosaic-col-down" />
            <MovingColumn
              tiles={COL_3}
              directionClass="mosaic-col-up-slow"
              className="hidden lg:block"
            />
          </div>

          {/* Mobile compact continuous horizontal band */}
          <div className="relative -mx-[var(--gutter)] overflow-hidden md:hidden">
            <div className="mosaic-marquee-x flex w-max">
              {[0, 1].map((group) => (
                <div
                  key={group}
                  aria-hidden={group === 1 ? "true" : undefined}
                  className="flex shrink-0 gap-3 pl-[var(--gutter)] pr-3"
                >
                  {mobileTiles.map((tile) => (
                    <MosaicCard
                      key={`m-${group}-${tile.id}`}
                      tile={tile}
                      compact
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
