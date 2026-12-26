"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TileKind = "project" | "image" | "tech" | "skill" | "keyword";
type TileTone = "dark" | "coral" | "lime" | "cobalt" | "teal";

interface GlobeTile {
  id: string;
  kind: TileKind;
  tone: TileTone;
  label: string;
  sublabel: string;
  href?: string;
  image?: { src: string; alt: string; w: number; h: number; lightBg: boolean };
  width: number;
  height: number;
  band: 0 | 1 | 2;
  baseAngle: number; // radians around Y
}

const BAND_CONFIG = [
  { latDeg: 32, count: 10, phase: 0.18, speed: 0.82 },
  { latDeg: 0, count: 12, phase: 0.0, speed: 1.0 },
  { latDeg: -32, count: 10, phase: 0.34, speed: 0.72 },
] as const;

const RAW_TILES: Omit<GlobeTile, "band" | "baseAngle">[] = [
  // Band 0 (top latitude — 10 tiles)
  { id: "g-react", kind: "tech", tone: "cobalt", label: "React", sublabel: "UI Architecture", width: 120, height: 74 },
  { id: "g-ai", kind: "keyword", tone: "coral", label: "AI", sublabel: "Applied Systems", width: 92, height: 72 },
  { id: "g-unishare", kind: "project", tone: "dark", label: "UniShare", sublabel: "Live Web App", href: "/work/unishare", width: 132, height: 80 },
  { id: "g-py", kind: "tech", tone: "lime", label: "Python", sublabel: "ML & Backend", width: 112, height: 72 },
  { id: "g-systems", kind: "keyword", tone: "dark", label: "Systems", sublabel: "End-to-End", width: 118, height: 70 },
  { id: "g-flask", kind: "tech", tone: "teal", label: "Flask", sublabel: "REST /analyze", width: 106, height: 72 },
  { id: "g-product", kind: "skill", tone: "dark", label: "Product Thinking", sublabel: "Scope & Trade-offs", width: 140, height: 76 },
  { id: "g-pg", kind: "tech", tone: "cobalt", label: "PostgreSQL", sublabel: "BCNF Schema", width: 128, height: 74 },
  { id: "g-auto", kind: "keyword", tone: "coral", label: "Automation", sublabel: "Workflows", width: 120, height: 72 },
  { id: "g-tw", kind: "tech", tone: "dark", label: "Tailwind CSS", sublabel: "Design Systems", width: 122, height: 72 },

  // Band 1 (equator — 12 larger hero panels)
  { id: "g-folioai", kind: "project", tone: "lime", label: "FolioAI", sublabel: "Portfolio & Risk", href: "/work/folioai", width: 162, height: 104 },
  {
    id: "g-relay-img",
    kind: "image",
    tone: "dark",
    label: "RelayDesk Flow",
    sublabel: "LangGraph Diagram",
    href: "/work/relaydesk",
    image: {
      src: "/projects/relaydesk/WORKFLOW_DIAGRAM_CUSTOMER_SUPPORT.png",
      alt: "RelayDesk multi-agent LangGraph workflow diagram",
      w: 836,
      h: 887,
      lightBg: true,
    },
    width: 142,
    height: 112,
  },
  { id: "g-lg", kind: "tech", tone: "cobalt", label: "LangGraph", sublabel: "Stateful Agents", width: 146, height: 90 },
  { id: "g-finance", kind: "keyword", tone: "dark", label: "Finance", sublabel: "Risk Scoring", width: 124, height: 86 },
  { id: "g-relay", kind: "project", tone: "coral", label: "RelayDesk", sublabel: "Agentic Support", href: "/work/relaydesk", width: 160, height: 104 },
  { id: "g-rag", kind: "tech", tone: "dark", label: "FAISS RAG", sublabel: "Semantic Retrieval", width: 144, height: 88 },
  { id: "g-bhasha", kind: "project", tone: "teal", label: "RuralSafe", sublabel: "6-Language UX", href: "/work/ruralsafe-bhasha-bridge", width: 152, height: 100 },
  {
    id: "g-hitl-img",
    kind: "image",
    tone: "dark",
    label: "Approval Gate",
    sublabel: "HITL Console",
    href: "/work/relaydesk",
    image: {
      src: "/projects/relaydesk/human-in-the-loop.png",
      alt: "RelayDesk human-in-the-loop terminal verification",
      w: 1442,
      h: 545,
      lightBg: false,
    },
    width: 164,
    height: 98,
  },
  { id: "g-applied", kind: "skill", tone: "dark", label: "Applied AI", sublabel: "Tool-Use & Eval", width: 140, height: 90 },
  { id: "g-insight", kind: "project", tone: "coral", label: "InsightDesk", sublabel: "Banking Sentiment", href: "/work/insightdesk", width: 154, height: 98 },
  { id: "g-next", kind: "tech", tone: "dark", label: "Next.js", sublabel: "App Router", width: 132, height: 86 },
  { id: "g-eng", kind: "skill", tone: "lime", label: "System Design", sublabel: "Relational & Async", width: 148, height: 92 },

  // Band 2 (bottom latitude — 10 tiles)
  { id: "g-ts", kind: "tech", tone: "cobalt", label: "TypeScript", sublabel: "Strict Types", width: 122, height: 74 },
  { id: "g-ml", kind: "skill", tone: "dark", label: "Machine Learning", sublabel: "Baselines & Eval", width: 138, height: 74 },
  { id: "g-ds", kind: "project", tone: "teal", label: "Data Science", sublabel: "Lab & Capstone", href: "/work/data-science-projects", width: 136, height: 78 },
  { id: "g-sqlite", kind: "tech", tone: "dark", label: "SQLite", sublabel: "Thread Memory", width: 112, height: 72 },
  { id: "g-solve", kind: "keyword", tone: "lime", label: "Engineering", sublabel: "Execution", width: 122, height: 72 },
  { id: "g-college", kind: "project", tone: "dark", label: "College Asst.", sublabel: "LangChain Tools", href: "/work/smart-college-assistant", width: 136, height: 78 },
  { id: "g-supa", kind: "tech", tone: "teal", label: "Supabase", sublabel: "Data Store", width: 114, height: 72 },
  { id: "g-lc", kind: "tech", tone: "coral", label: "LangChain", sublabel: "Agent Tools", width: 122, height: 74 },
  { id: "g-sock", kind: "tech", tone: "dark", label: "Socket.io", sublabel: "Sim. Stream", width: 116, height: 72 },
  { id: "g-prob", kind: "skill", tone: "cobalt", label: "Problem Solving", sublabel: "First Principles", width: 136, height: 76 },
];

const GLOBE_TILES: GlobeTile[] = (() => {
  const result: GlobeTile[] = [];
  let cursor = 0;
  for (let b = 0; b < BAND_CONFIG.length; b++) {
    const cfg = BAND_CONFIG[b];
    for (let i = 0; i < cfg.count; i++) {
      const item = RAW_TILES[cursor++];
      result.push({
        ...item,
        band: b as 0 | 1 | 2,
        baseAngle: cfg.phase + (i / cfg.count) * Math.PI * 2,
      });
    }
  }
  return result;
})();

const TONE_CLASS: Record<TileTone, string> = {
  dark: "border-ivory/15 bg-[#121721]/95 text-ivory hover:border-coral/70",
  coral: "border-[#ff8a70]/50 bg-coral text-ink hover:border-ivory",
  lime: "border-[#e4f78c]/55 bg-lime text-ink hover:border-ivory",
  cobalt: "border-[#84a4ff]/55 bg-cobalt text-ivory hover:border-ivory",
  teal: "border-[#67e8d6]/50 bg-teal text-ink hover:border-ivory",
};

const KIND_TAG: Record<TileKind, string> = {
  project: "PROJECT",
  image: "DIAGRAM",
  tech: "STACK",
  skill: "FOCUS",
  keyword: "DOMAIN",
};

function TileFace({ tile }: { tile: GlobeTile }) {
  const isLightText = tile.tone === "dark" || tile.tone === "cobalt";

  if (tile.image) {
    return (
      <div className="flex h-full flex-col justify-between gap-1.5 p-2">
        <div
          className={cn(
            "relative min-h-0 flex-1 overflow-hidden rounded-[4px] border border-ivory/12 p-1",
            tile.image.lightBg ? "bg-white" : "bg-[#1a1d22]"
          )}
        >
          <Image
            src={tile.image.src}
            alt={tile.image.alt}
            width={tile.image.w}
            height={tile.image.h}
            sizes="180px"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span className="truncate font-display text-[11px] font-bold leading-none">
            {tile.label}
          </span>
          <span className="shrink-0 font-mono text-[8.5px] opacity-65">
            {tile.sublabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between p-3">
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "font-mono text-[8.5px] font-medium tracking-[0.12em]",
            isLightText ? "opacity-60" : "opacity-65"
          )}
        >
          {KIND_TAG[tile.kind]}
        </span>
        {tile.href ? (
          <ArrowUpRight className="h-3 w-3 opacity-75" aria-hidden="true" />
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isLightText ? "bg-ivory/45" : "bg-ink/45"
            )}
          />
        )}
      </div>

      <div>
        <p
          className={cn(
            "font-display font-bold leading-[1.08] tracking-[-0.02em]",
            tile.kind === "keyword"
              ? "text-[18px]"
              : tile.band === 1
                ? "text-[16px]"
                : "text-[13.5px]"
          )}
        >
          {tile.label}
        </p>
        <p
          className={cn(
            "mt-1 truncate font-mono text-[9.5px] leading-none",
            isLightText ? "opacity-72" : "opacity-70"
          )}
        >
          {tile.sublabel}
        </p>
      </div>
    </div>
  );
}

/**
 * Interactive 3D Spherical Tile Globe.
 * Replaces the horizontal skills strip with 32 individual rectangular panels
 * distributed across 3 curved latitude bands around a dark volumetric core.
 * Positions, scale, opacity, occlusion, and z-index are updated directly on
 * DOM refs inside requestAnimationFrame for silky 60fps with zero React re-renders.
 */
export function TileGlobeSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  const [hoveredTile, setHoveredTile] = useState<GlobeTile | null>(null);
  const [selectedTile, setSelectedTile] = useState<GlobeTile>(
    () => GLOBE_TILES.find((t) => t.id === "g-folioai") ?? GLOBE_TILES[0]
  );

  // Refs shared with animation loop (never cause React re-renders)
  const pausedRef = useRef(false);
  const hoveredIdRef = useRef<string | null>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    lastX: number;
    velocity: number;
    moved: boolean;
  }>({ active: false, lastX: 0, velocity: 0, moved: false });
  const yawRef = useRef(0.35);

  useEffect(() => {
    hoveredIdRef.current = hoveredTile?.id ?? null;
    pausedRef.current = Boolean(hoveredTile);
  }, [hoveredTile]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    let lastTime = performance.now();
    let radius = 320;
    let verticalScale = 0.92;
    let isMobile = false;

    const measure = () => {
      const w = stage.clientWidth || 800;
      isMobile = w < 640;
      radius = isMobile
        ? Math.max(145, Math.min(205, w * 0.44))
        : Math.max(250, Math.min(355, w * 0.34));
      verticalScale = isMobile ? 0.78 : 0.88;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    const renderFrame = (time: number) => {
      const dt = Math.min(48, Math.max(0, time - lastTime));
      lastTime = time;

      // Smooth pointer parallax damping
      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * 0.06;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * 0.06;

      if (!reduceMotion && !pausedRef.current && !dragRef.current.active) {
        yawRef.current += dt * 0.00022;
      }

      if (!dragRef.current.active && Math.abs(dragRef.current.velocity) > 0.00001) {
        yawRef.current += dragRef.current.velocity * dt;
        dragRef.current.velocity *= 0.93;
      }

      // Base tilt (gives spherical curvature + Reference 2 orbital ring read)
      const tiltX = -0.22 + pointerCurrentRef.current.y * 0.16;
      const cosT = Math.cos(tiltX);
      const sinT = Math.sin(tiltX);
      const yawOffset = yawRef.current + pointerCurrentRef.current.x * 0.24;
      const perspective = isMobile ? 760 : 1080;

      for (let i = 0; i < GLOBE_TILES.length; i++) {
        const el = tileRefs.current[i];
        if (!el) continue;

        const tile = GLOBE_TILES[i];
        const band = BAND_CONFIG[tile.band];

        // On compact mobile screens, hide subtle outer clutter tiles only if needed?
        // Actually keep all 3 bands neatly scaled for rich 3D volume without overflow.
        const lat = (band.latDeg * Math.PI) / 180;
        const cosLat = Math.cos(lat);
        const sinLat = Math.sin(lat);

        // Stagger band speeds very slightly so panels glide past each other
        const theta = tile.baseAngle + yawOffset * band.speed;
        const sinTheta = Math.sin(theta);
        const cosTheta = Math.cos(theta);

        // Raw spherical coordinates
        const x0 = radius * cosLat * sinTheta;
        const y0 = -radius * sinLat * verticalScale;
        const z0 = radius * cosLat * cosTheta;

        // Rotate sphere around X axis by tiltX
        const y = y0 * cosT - z0 * sinT;
        const z = y0 * sinT + z0 * cosT;

        // Normalize depth [-1, +1]
        const depthNorm = Math.max(-1, Math.min(1, z / radius));
        const isHovered = hoveredIdRef.current === tile.id;

        // Gentle perspective projection + scale/opacity falloff
        const projScale = perspective / (perspective - z);
        const tileScale = isMobile
          ? (0.64 + (depthNorm + 1) * 0.14) * (isHovered ? 1.18 : 1)
          : (0.72 + (depthNorm + 1) * 0.16) * (isHovered ? 1.14 : 1);
        const finalScale = Math.min(1.24, projScale * tileScale);

        const opacity = isHovered
          ? 1
          : depthNorm < -0.15
            ? 0.16 + ((depthNorm + 1) / 0.85) * 0.24
            : 0.4 + ((depthNorm + 0.15) / 1.15) * 0.6;

        // Yaw tangent angle so panels genuinely wrap along the sphere surface
        const rotY = (theta * 180) / Math.PI;
        const rotX = -band.latDeg * 0.42;

        // Front tiles sit above the core (zIndex 30+), back tiles behind (zIndex 1..18)
        const zIndex = isHovered
          ? 80
          : Math.round(depthNorm >= 0 ? 32 + depthNorm * 28 : 12 + (depthNorm + 1) * 10);

        el.style.transform = `translate3d(${x0.toFixed(1)}px, ${y.toFixed(1)}px, ${(isHovered ? z + 90 : z).toFixed(1)}px) translate(-50%, -50%) rotateY(${rotY.toFixed(1)}deg) rotateX(${rotX.toFixed(1)}deg) scale(${finalScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter = isHovered
          ? "brightness(1.08)"
          : depthNorm < -0.2
            ? "brightness(0.62) saturate(0.7)"
            : "brightness(1)";
        el.style.pointerEvents = depthNorm > -0.35 || isHovered ? "auto" : "none";
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTargetRef.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.lastX = e.clientX;
        if (Math.abs(dx) > 2) dragRef.current.moved = true;
        yawRef.current += dx * 0.0055;
        dragRef.current.velocity = dx * 0.00028;
        if (reduceMotion) renderFrame(performance.now());
      }
    };

    const onPointerLeave = () => {
      pointerTargetRef.current = { x: 0, y: 0 };
      dragRef.current.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragRef.current = {
        active: true,
        lastX: e.clientX,
        velocity: 0,
        moved: false,
      };
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [reduceMotion]);

  const active = hoveredTile ?? selectedTile;

  return (
    <section
      aria-labelledby="tile-globe-heading"
      className="relative overflow-x-clip border-y border-border bg-[#0a0d12] py-20 text-ivory sm:py-24 lg:py-28"
    >
      {/* Subtle atmospheric backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-lines opacity-35" />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.12),rgba(255,98,66,0.06)_42%,transparent_72%)]" />
      </div>

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="mb-8 flex flex-col justify-between gap-4 border-b border-ivory/10 pb-6 md:flex-row md:items-end"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-lime">
              Capabilities &amp; builds · Orbital atlas
            </p>
            <h2
              id="tile-globe-heading"
              className="text-display-section text-ivory"
            >
              Everything connected in one field.
            </h2>
          </div>

          <p className="max-w-[38ch] font-mono text-[11px] leading-relaxed text-ivory/55 md:text-right">
            Drag to rotate · hover any panel to bring it forward · project tiles
            open their case study.
          </p>
        </motion.div>

        {/* 3D Spherical Tile Globe Stage */}
        <div
          ref={stageRef}
          className="relative mx-auto flex h-[390px] w-full cursor-grab select-none items-center justify-center overflow-hidden rounded-[var(--radius-panel)] border border-ivory/10 bg-[#07090d]/85 active:cursor-grabbing sm:h-[490px] lg:h-[560px]"
          style={{ perspective: "1100px", touchAction: "pan-y" }}
          role="region"
          aria-label="Interactive 3D globe of projects, technologies, and disciplines"
        >
          {/* Inner volumetric dark core providing genuine front/back occlusion */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-[24] flex h-[170px] w-[170px] items-center justify-center rounded-full sm:h-[245px] sm:w-[245px] lg:h-[290px] lg:w-[290px]"
            style={{
              background:
                "radial-gradient(circle at 38% 34%, rgba(79,124,255,0.22) 0%, rgba(12,15,20,0.96) 52%, rgba(7,9,13,0.99) 100%)",
              boxShadow:
                "inset 0 0 42px rgba(79,124,255,0.18), 0 0 90px rgba(7,9,13,0.95)",
              border: "1px solid rgba(243,241,234,0.08)",
            }}
          >
            {/* Subtle orbital latitude arcs inside core */}
            <div className="h-[72%] w-[72%] rounded-full border border-dashed border-ivory/12" />
            <div className="absolute h-[48%] w-[94%] rotate-[-14deg] rounded-full border border-coral/25" />
            <div className="absolute flex flex-col items-center text-center">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/45">
                32 tiles
              </span>
              <span className="mt-1 font-display text-xs font-bold text-ivory/80 sm:text-sm">
                AI · Code · Product
              </span>
            </div>
          </div>

          {/* 32 curved 3D panels positioned continuously around the sphere */}
          <div className="pointer-events-none absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {GLOBE_TILES.map((tile, idx) => (
              <div
                key={tile.id}
                ref={(el) => {
                  tileRefs.current[idx] = el;
                }}
                onMouseEnter={() => {
                  setHoveredTile(tile);
                  setSelectedTile(tile);
                }}
                onMouseLeave={() => setHoveredTile(null)}
                onClick={(e) => {
                  if (dragRef.current.moved) {
                    e.preventDefault();
                    return;
                  }
                  setSelectedTile(tile);
                }}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: `${tile.width}px`,
                  height: `${tile.height}px`,
                  willChange: "transform, opacity",
                  transformStyle: "preserve-3d",
                }}
              >
                {tile.href ? (
                  <Link
                    href={tile.href}
                    className={cn(
                      "block h-full w-full overflow-hidden rounded-[8px] border shadow-[0_14px_34px_rgba(0,0,0,0.48)] transition-colors duration-200",
                      TONE_CLASS[tile.tone]
                    )}
                    onFocus={() => {
                      setHoveredTile(tile);
                      setSelectedTile(tile);
                    }}
                    onBlur={() => setHoveredTile(null)}
                  >
                    <TileFace tile={tile} />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onFocus={() => {
                      setHoveredTile(tile);
                      setSelectedTile(tile);
                    }}
                    onBlur={() => setHoveredTile(null)}
                    className={cn(
                      "block h-full w-full cursor-default overflow-hidden rounded-[8px] border text-left shadow-[0_14px_34px_rgba(0,0,0,0.44)] transition-colors duration-200",
                      TONE_CLASS[tile.tone]
                    )}
                  >
                    <TileFace tile={tile} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quiet contextual readout bar for the active / hovered tile */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-control)] border border-ivory/10 bg-surface/65 px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-[4px] border border-ivory/15 bg-obsidian px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-lime">
              {KIND_TAG[active.kind]}
            </span>
            <p className="font-display text-sm font-bold text-ivory sm:text-base">
              {active.label}
            </p>
            <span className="hidden text-ivory/25 sm:inline" aria-hidden="true">
              /
            </span>
            <p className="font-mono text-xs text-ivory/65">{active.sublabel}</p>
          </div>

          {active.href ? (
            <Link
              href={active.href}
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-medium text-coral-ink transition-colors hover:text-lime"
            >
              <span>Open case study</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          ) : (
            <span className="font-mono text-[11px] text-ivory/45">
              Hover a project panel to jump straight in
            </span>
          )}
        </div>
      </Container>
    </section>
  );
}
