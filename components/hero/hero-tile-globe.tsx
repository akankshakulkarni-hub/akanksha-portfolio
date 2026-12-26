"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type PanelTone = "ink" | "slate" | "coral" | "lime" | "cobalt" | "ivory";

interface GlobePanel {
  id: string;
  label: string;
  sub?: string;
  href?: string;
  tone: PanelTone;
  image?: { src: string; alt: string; w: number; h: number; lightBg: boolean };
  latDeg: number;
  lonDeg: number;
  wRatio: number;
  hRatio: number;
}

// 52 curved panels forming a HOLLOW spherical surface — zero solid core sphere behind them.
const BANDS = [
  { latDeg: 55, count: 6, phase: 12, wRatio: 0.42, hRatio: 0.25 },
  { latDeg: 28, count: 12, phase: 0, wRatio: 0.39, hRatio: 0.26 },
  { latDeg: 0, count: 16, phase: 11, wRatio: 0.36, hRatio: 0.27 },
  { latDeg: -28, count: 12, phase: 15, wRatio: 0.39, hRatio: 0.26 },
  { latDeg: -55, count: 6, phase: 24, wRatio: 0.42, hRatio: 0.25 },
] as const;

type SeedItem = Omit<GlobePanel, "latDeg" | "lonDeg" | "wRatio" | "hRatio">;

const PANEL_SEEDS: SeedItem[] = [
  // Band +55 (6)
  { id: "p01", label: "AI", sub: "Applied", tone: "coral" },
  { id: "p02", label: "React", sub: "UI", tone: "slate" },
  { id: "p03", label: "ML", sub: "Models", tone: "ink" },
  { id: "p04", label: "SQL", sub: "BCNF", tone: "lime" },
  { id: "p05", label: "UX", sub: "Civic", tone: "cobalt" },
  { id: "p06", label: "RAG", sub: "FAISS", tone: "slate" },

  // Band +28 (12)
  { id: "p07", label: "FolioAI", sub: "FinTech", href: "/work/folioai", tone: "lime" },
  { id: "p08", label: "Python", sub: "ML", tone: "ink" },
  {
    id: "p09",
    label: "Flow",
    sub: "RelayDesk",
    href: "/work/relaydesk",
    tone: "ivory",
    image: {
      src: "/projects/relaydesk/WORKFLOW_DIAGRAM_CUSTOMER_SUPPORT.png",
      alt: "RelayDesk LangGraph workflow diagram",
      w: 836,
      h: 887,
      lightBg: true,
    },
  },
  { id: "p10", label: "Systems", sub: "Design", tone: "slate" },
  { id: "p11", label: "Next.js", sub: "App", tone: "ink" },
  { id: "p12", label: "LangGraph", sub: "Agents", tone: "coral" },
  { id: "p13", label: "Product", sub: "Scope", tone: "slate" },
  { id: "p14", label: "UniShare", sub: "Live", href: "/work/unishare", tone: "cobalt" },
  { id: "p15", label: "Flask", sub: "API", tone: "ink" },
  { id: "p16", label: "Finance", sub: "Risk", tone: "slate" },
  { id: "p17", label: "TS", sub: "Strict", tone: "ivory" },
  { id: "p18", label: "Design", sub: "Craft", tone: "coral" },

  // Band 0 Equator (16)
  { id: "p19", label: "RelayDesk", sub: "Agentic", href: "/work/relaydesk", tone: "coral" },
  { id: "p20", label: "Postgres", sub: "Schema", tone: "slate" },
  {
    id: "p21",
    label: "HITL",
    sub: "Gate",
    href: "/work/relaydesk",
    tone: "ink",
    image: {
      src: "/projects/relaydesk/human-in-the-loop.png",
      alt: "RelayDesk human approval terminal output",
      w: 1442,
      h: 545,
      lightBg: false,
    },
  },
  { id: "p22", label: "Applied AI", sub: "Tools", tone: "lime" },
  { id: "p23", label: "RuralSafe", sub: "11 langs", href: "/work/ruralsafe-bhasha-bridge", tone: "ivory" },
  { id: "p24", label: "Socket.io", sub: "Sim.", tone: "ink" },
  { id: "p25", label: "Insight", sub: "NLP", href: "/work/insightdesk", tone: "cobalt" },
  { id: "p26", label: "Tailwind", sub: "CSS 4", tone: "slate" },
  {
    id: "p27",
    label: "Memory",
    sub: "SQLite",
    href: "/work/relaydesk",
    tone: "ink",
    image: {
      src: "/projects/relaydesk/memory_recall_agent.png",
      alt: "RelayDesk memory recall output",
      w: 1432,
      h: 467,
      lightBg: false,
    },
  },
  { id: "p28", label: "FolioAI", sub: "Risk", href: "/work/folioai", tone: "coral" },
  { id: "p29", label: "Automate", sub: "Route", tone: "slate" },
  { id: "p30", label: "Supabase", sub: "Data", tone: "lime" },
  { id: "p31", label: "Data Lab", sub: "Grid", href: "/work/data-science-projects", tone: "ink" },
  { id: "p32", label: "LangChain", sub: "Tools", tone: "ivory" },
  { id: "p33", label: "Vector", sub: "FAISS", tone: "cobalt" },
  { id: "p34", label: "BCNF", sub: "SQL", tone: "slate" },

  // Band -28 (12)
  { id: "p35", label: "Software", sub: "Eng.", tone: "slate" },
  { id: "p36", label: "JWT", sub: "bcrypt", tone: "ink" },
  {
    id: "p37",
    label: "Router",
    sub: "Trace",
    href: "/work/relaydesk",
    tone: "ink",
    image: {
      src: "/projects/relaydesk/agent_routing.png",
      alt: "RelayDesk conditional agent routing output",
      w: 592,
      h: 167,
      lightBg: false,
    },
  },
  { id: "p38", label: "GPT-4o", sub: "mini", tone: "cobalt" },
  { id: "p39", label: "College", sub: "Asst.", href: "/work/smart-college-assistant", tone: "coral" },
  { id: "p40", label: "TF-IDF", sub: "LogReg", tone: "slate" },
  { id: "p41", label: "Node.js", sub: "API", tone: "ink" },
  { id: "p42", label: "Speech", sub: "Audio", tone: "lime" },
  { id: "p43", label: "CSV", sub: "Export", tone: "slate" },
  { id: "p44", label: "scikit", sub: "learn", tone: "ivory" },
  { id: "p45", label: "Guard", sub: "Safe", tone: "ink" },
  { id: "p46", label: "Express", sub: "Server", tone: "cobalt" },

  // Band -55 (6)
  { id: "p47", label: "Product", sub: "Craft", tone: "slate" },
  { id: "p48", label: "Code", sub: "Build", tone: "coral" },
  { id: "p49", label: "Vite", sub: "Dev", tone: "ink" },
  { id: "p50", label: "NLP", sub: "Bank", tone: "lime" },
  { id: "p51", label: "REST", sub: "API", tone: "cobalt" },
  { id: "p52", label: "Eval", sub: "Check", tone: "slate" },
];

const PANELS: GlobePanel[] = (() => {
  const list: GlobePanel[] = [];
  let cursor = 0;
  for (const band of BANDS) {
    for (let i = 0; i < band.count; i++) {
      const seed = PANEL_SEEDS[cursor++];
      list.push({
        ...seed,
        latDeg: band.latDeg,
        lonDeg: band.phase + (i / band.count) * 360,
        wRatio: band.wRatio,
        hRatio: band.hRatio,
      });
    }
  }
  return list;
})();

const TONE_STYLE: Record<PanelTone, string> = {
  ink: "bg-[#121721]/95 text-ivory border-ivory/22",
  slate: "bg-[#1b2332]/95 text-ivory border-ivory/18",
  coral: "bg-coral text-ink border-ink/20",
  lime: "bg-lime text-ink border-ink/20",
  cobalt: "bg-[#3158c8] text-ivory border-ivory/22",
  ivory: "bg-[#ebe8df] text-ink border-ink/18",
};

function PanelContent({ panel }: { panel: GlobePanel }) {
  if (panel.image) {
    return (
      <div className="flex h-full w-full flex-col justify-between p-1">
        <div
          className={cn(
            "relative min-h-0 flex-1 overflow-hidden rounded-[2px] p-0.5",
            panel.image.lightBg ? "bg-white" : "bg-[#181b20]"
          )}
        >
          <Image
            src={panel.image.src}
            alt={panel.image.alt}
            width={panel.image.w}
            height={panel.image.h}
            sizes="96px"
            className="h-full w-full object-contain"
          />
        </div>
        <span className="mt-0.5 block truncate px-0.5 text-center font-mono text-[7px] font-medium leading-tight tracking-[0.06em] opacity-80">
          {panel.label}
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-1.5 text-center">
      <span className="block max-w-full truncate font-display text-[9px] font-bold leading-tight tracking-[-0.015em] sm:text-[10px]">
        {panel.label}
      </span>
      {panel.sub && (
        <span className="mt-0.5 block max-w-full truncate font-mono text-[6.5px] leading-tight opacity-72 sm:text-[7.5px]">
          {panel.sub}
        </span>
      )}
    </div>
  );
}

/**
 * Hollow 52-panel 3D Spherical Tile Globe.
 * NO solid black sphere underneath — the rectangular curved panels themselves
 * define the globe's silhouette, with genuine open gaps between tiles revealing
 * the background and faint rear-hemisphere panels behind them.
 */
export function HeroTileGlobe() {
  const stageRef = useRef<HTMLDivElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduceMotion = useReducedMotion();

  const [radius, setRadius] = useState(216);
  const [hovered, setHovered] = useState<GlobePanel | null>(null);

  const hoveredRef = useRef<string | null>(null);
  const yawRef = useRef(18);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; lastX: number; moved: boolean }>({
    active: false,
    lastX: 0,
    moved: false,
  });

  useEffect(() => {
    hoveredRef.current = hovered?.id ?? null;
  }, [hovered]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const box = Math.min(stage.clientWidth || 500, stage.clientHeight || 500);
      setRadius(Math.round(Math.max(142, Math.min(228, box * 0.43))));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const sphere = sphereRef.current;
    if (!stage || !sphere) return;

    let rafId = 0;
    let lastTime = performance.now();
    const degToRad = Math.PI / 180;

    const tick = (now: number) => {
      const dt = Math.min(48, Math.max(0, now - lastTime));
      lastTime = now;

      pointerCurrent.current.x +=
        (pointerTarget.current.x - pointerCurrent.current.x) * 0.06;
      pointerCurrent.current.y +=
        (pointerTarget.current.y - pointerCurrent.current.y) * 0.06;

      if (!reduceMotion && !hoveredRef.current && !dragRef.current.active) {
        yawRef.current += dt * 0.011; // ~33s per smooth full rotation
      }

      const rotY = yawRef.current + pointerCurrent.current.x * 16;
      const rotX = -11 + pointerCurrent.current.y * 11;

      sphere.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      // True depth-based transparency & shading across the hollow spherical shell
      const rX = rotX * degToRad;
      const rY = rotY * degToRad;
      const cosRX = Math.cos(rX);
      const sinRX = Math.sin(rX);
      const cosRY = Math.cos(rY);
      const sinRY = Math.sin(rY);

      for (let i = 0; i < PANELS.length; i++) {
        const el = panelRefs.current[i];
        if (!el) continue;

        const p = PANELS[i];
        const lat = p.latDeg * degToRad;
        const lon = p.lonDeg * degToRad;

        const x0 = Math.cos(lat) * Math.sin(lon);
        const y0 = -Math.sin(lat);
        const z0 = Math.cos(lat) * Math.cos(lon);

        const x1 = x0 * cosRY + z0 * sinRY;
        const z1 = -x0 * sinRY + z0 * cosRY;
        const zFinal = -y0 * sinRX + z1 * cosRX;
        void x1;

        const isHovered = hoveredRef.current === p.id;
        if (isHovered) {
          el.style.opacity = "1";
          el.style.filter = "brightness(1.12)";
          el.style.pointerEvents = "auto";
        } else if (zFinal < -0.02) {
          // Back hemisphere: visible through the open gaps as faint hollow depth silhouettes
          const backT = Math.max(0, (zFinal + 1) / 0.98);
          el.style.opacity = (0.12 + backT * 0.24).toFixed(3);
          el.style.filter = `brightness(${(0.36 + backT * 0.28).toFixed(2)}) saturate(0.55)`;
          el.style.pointerEvents = "none";
        } else {
          // Front hemisphere: crisp, bright, defining the outer sphere silhouette
          const frontT = Math.min(1, (zFinal + 0.02) / 1.02);
          el.style.opacity = (0.68 + frontT * 0.32).toFixed(3);
          el.style.filter = `brightness(${(0.8 + frontT * 0.26).toFixed(2)})`;
          el.style.pointerEvents = "auto";
        }
      }

      if (!reduceMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick(performance.now());

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerTarget.current = {
        x: Math.max(-1, Math.min(1, nx)),
        y: Math.max(-1, Math.min(1, ny)),
      };
      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.lastX = e.clientX;
        if (Math.abs(dx) > 2) dragRef.current.moved = true;
        yawRef.current += dx * 0.36;
        if (reduceMotion) tick(performance.now());
      }
    };

    const onPointerLeave = () => {
      pointerTarget.current = { x: 0, y: 0 };
      dragRef.current.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragRef.current = { active: true, lastX: e.clientX, moved: false };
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
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [reduceMotion]);

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}
      className="mx-auto flex w-full max-w-[356px] flex-col items-center sm:max-w-[490px] lg:max-w-[536px]"
    >
      <div
        ref={stageRef}
        role="region"
        aria-label="Interactive hollow 3D globe composed of 52 portfolio panels"
        className="relative flex aspect-square w-full cursor-grab select-none items-center justify-center active:cursor-grabbing"
        style={{ perspective: "980px", touchAction: "pan-y" }}
      >
        {/* Ultra-subtle ambient ground glow — NO solid black sphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(79,124,255,0.09),rgba(255,98,66,0.04)_48%,transparent_72%)]"
        />

        {/* Hollow 3D Spherical Shell of 52 curved rectangular panels */}
        <div
          ref={sphereRef}
          className="relative h-0 w-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {PANELS.map((panel, idx) => {
            const w = Math.round(radius * panel.wRatio);
            const h = Math.round(radius * panel.hRatio);
            const isHovered = hovered?.id === panel.id;
            const zPush = isHovered ? radius + 24 : radius;

            const inner = (
              <div
                className={cn(
                  "h-full w-full overflow-hidden rounded-[4px] border shadow-[0_8px_20px_rgba(0,0,0,0.42)] transition-colors duration-200",
                  TONE_STYLE[panel.tone],
                  isHovered && "border-ivory shadow-[0_0_26px_rgba(255,98,66,0.34)]"
                )}
              >
                <PanelContent panel={panel} />
              </div>
            );

            return (
              <div
                key={panel.id}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                onMouseEnter={() => setHovered(panel)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: `${w}px`,
                  height: `${h}px`,
                  transform: `translate(-50%, -50%) rotateY(${panel.lonDeg}deg) rotateX(${panel.latDeg}deg) translateZ(${zPush}px)`,
                  backfaceVisibility: "visible",
                  willChange: "transform, opacity",
                  transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {panel.href ? (
                  <Link
                    href={panel.href}
                    aria-label={`${panel.label}${panel.sub ? ` — ${panel.sub}` : ""}`}
                    onClick={(e) => {
                      if (dragRef.current.moved) e.preventDefault();
                    }}
                    onFocus={() => setHovered(panel)}
                    onBlur={() => setHovered(null)}
                    className="block h-full w-full"
                  >
                    {inner}
                  </Link>
                ) : (
                  inner
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiet restrained caption underneath the globe */}
      <div className="mt-1 flex min-h-[24px] items-center justify-center gap-2 font-mono text-[10.5px] tracking-[0.1em] text-ivory/50">
        {hovered ? (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
            <span className="text-ivory/85">{hovered.label}</span>
            {hovered.sub && <span>· {hovered.sub}</span>}
            {hovered.href && <span className="text-lime">↗ open</span>}
          </>
        ) : (
          <span>52 panels · Drag to rotate</span>
        )}
      </div>
    </motion.div>
  );
}
