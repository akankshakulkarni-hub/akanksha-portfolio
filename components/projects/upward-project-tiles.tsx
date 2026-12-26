"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Compact Atrium MTL-inspired 3-lane moving tile mosaic designed to sit inside
 * the RIGHT column of the Projects page upper introduction section.
 *
 * Colour system derived strictly from COVER_TONE in ProjectArchive3D:
 * - coral: bg-coral (#ff6242), text-ink, spine #d94d35
 * - lime:  bg-lime  (#d4f05b), text-ink, spine #b6c64e
 * - ink:   bg-ink   (#090b0f), text-ivory, border ivory/15, accent text-lime
 *
 * Strict lane directions:
 * - Top lane:    moves continuously downward
 * - Middle lane: moves continuously upward
 * - Bottom lane: moves continuously downward
 */
type ShelfSurface = "coral" | "lime" | "ink";

type CompactTile =
  | {
      id: string;
      kind: "text";
      title: string;
      meta: string;
      surface: ShelfSurface;
    }
  | {
      id: string;
      kind: "image";
      src: string;
      alt: string;
      label: string;
      w: number;
      h: number;
      lightBg: boolean;
    };

const SURFACE_STYLE: Record<ShelfSurface, string> = {
  coral: "bg-coral text-ink border border-ink/15",
  lime: "bg-lime text-ink border border-ink/15",
  ink: "bg-ink text-ivory border border-ivory/15",
};

const SPINE_STYLE: Record<ShelfSurface, string> = {
  coral: "bg-[#d94d35]",
  lime: "bg-[#b6c64e]",
  ink: "bg-[#151820] border-r border-ivory/12",
};

/* Lane 1 (DOWN) — 2 clean 3-tile rows */
const LANE_1: CompactTile[] = [
  { id: "l1-1", kind: "text", title: "FolioAI", meta: "BCNF · Risk", surface: "lime" },
  {
    id: "l1-2",
    kind: "image",
    src: "/projects/relaydesk/WORKFLOW_DIAGRAM_CUSTOMER_SUPPORT.png",
    alt: "RelayDesk workflow diagram",
    label: "LangGraph",
    w: 836,
    h: 887,
    lightBg: true,
  },
  { id: "l1-3", kind: "text", title: "UniShare", meta: "Live App", surface: "coral" },
  { id: "l1-4", kind: "text", title: "InsightDesk", meta: "Flask NLP", surface: "ink" },
  { id: "l1-5", kind: "text", title: "RuralSafe", meta: "11 langs", surface: "coral" },
  { id: "l1-6", kind: "text", title: "Data Lab", meta: "Capstone", surface: "lime" },
];

/* Lane 2 (UP — opposite direction) — 2 clean 3-tile rows */
const LANE_2: CompactTile[] = [
  { id: "l2-1", kind: "text", title: "RelayDesk", meta: "4 Agents", surface: "coral" },
  {
    id: "l2-2",
    kind: "image",
    src: "/projects/relaydesk/human-in-the-loop.png",
    alt: "RelayDesk human approval terminal output",
    label: "HITL",
    w: 1442,
    h: 545,
    lightBg: false,
  },
  { id: "l2-3", kind: "text", title: "FAISS RAG", meta: "Retrieval", surface: "ink" },
  { id: "l2-4", kind: "text", title: "NumericGuard", meta: "Safety UX", surface: "lime" },
  {
    id: "l2-5",
    kind: "image",
    src: "/projects/relaydesk/agent_routing.png",
    alt: "RelayDesk agent routing output",
    label: "Router",
    w: 592,
    h: 167,
    lightBg: false,
  },
  { id: "l2-6", kind: "text", title: "JWT · bcrypt", meta: "Auth", surface: "ink" },
];

/* Lane 3 (DOWN) — 2 clean 3-tile rows */
const LANE_3: CompactTile[] = [
  { id: "l3-1", kind: "text", title: "PostgreSQL", meta: "Schema", surface: "ink" },
  { id: "l3-2", kind: "text", title: "Socket.io", meta: "Simulated", surface: "lime" },
  {
    id: "l3-3",
    kind: "image",
    src: "/projects/relaydesk/memory_recall_agent.png",
    alt: "RelayDesk memory recall output",
    label: "Memory",
    w: 1432,
    h: 467,
    lightBg: false,
  },
  { id: "l3-4", kind: "text", title: "React + Vite", meta: "Frontend", surface: "coral" },
  { id: "l3-5", kind: "text", title: "College Asst.", meta: "LangChain", surface: "ink" },
  { id: "l3-6", kind: "text", title: "Supabase", meta: "Storage", surface: "lime" },
];

function CompactCard({ tile }: { tile: CompactTile }) {
  if (tile.kind === "image") {
    return (
      <figure className="flex h-[74px] items-center gap-2 overflow-hidden rounded-[5px] border border-ivory/15 bg-ink px-2 py-1.5">
        <div
          className={cn(
            "relative h-full w-16 shrink-0 overflow-hidden rounded-[3px] p-0.5",
            tile.lightBg ? "bg-white" : "bg-[#1a1d22]"
          )}
        >
          <Image
            src={tile.src}
            alt={tile.alt}
            width={tile.w}
            height={tile.h}
            sizes="80px"
            className="h-full w-full object-contain"
          />
        </div>
        <figcaption className="min-w-0 truncate font-mono text-[10px] leading-snug text-ivory/75">
          {tile.label}
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={cn(
        "flex h-[74px] overflow-hidden rounded-[5px]",
        SURFACE_STYLE[tile.surface]
      )}
    >
      <span aria-hidden="true" className={cn("h-full w-1.5 shrink-0", SPINE_STYLE[tile.surface])} />
      <div className="flex min-w-0 flex-1 flex-col justify-center px-3 py-2">
        <p className="truncate font-display text-[13.5px] font-bold leading-snug tracking-[-0.015em]">
          {tile.title}
        </p>
        <p
          className={cn(
            "mt-0.5 truncate font-mono text-[10px] leading-snug",
            tile.surface === "ink" ? "text-lime/90" : "opacity-75"
          )}
        >
          {tile.meta}
        </p>
      </div>
    </div>
  );
}

function MosaicLane({
  tiles,
  direction,
}: {
  tiles: CompactTile[];
  direction: "down" | "up" | "down-slow";
}) {
  const animClass =
    direction === "up"
      ? "track-flow-up"
      : direction === "down-slow"
        ? "track-flow-down-slow"
        : "track-flow-down";

  return (
    <div className="track-window track-fade-mask relative h-[96px] overflow-hidden sm:h-[100px]">
      <div className={cn("flex flex-col", animClass)}>
        {/* Primary clean 3-column band */}
        <div className="grid grid-cols-2 gap-2.5 pb-2.5 sm:grid-cols-3">
          {tiles.map((tile) => (
            <CompactCard key={tile.id} tile={tile} />
          ))}
        </div>
        {/* Exact seamless duplicate */}
        <div aria-hidden="true" className="grid grid-cols-2 gap-2.5 pb-2.5 sm:grid-cols-3">
          {tiles.map((tile) => (
            <CompactCard key={`${tile.id}-dup`} tile={tile} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function UpwardProjectTiles() {
  return (
    <div
      aria-label="Compact moving project tile mosaic"
      className="space-y-2 rounded-[var(--radius-panel)] border border-border bg-obsidian/70 p-2.5 sm:p-3"
    >
      <MosaicLane tiles={LANE_1} direction="down" />
      <MosaicLane tiles={LANE_2} direction="up" />
      <MosaicLane tiles={LANE_3} direction="down-slow" />
    </div>
  );
}
