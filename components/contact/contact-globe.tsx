"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Contact signal globe — an original canvas-2D particle sphere.
 *
 * Not a map and not a copy of any reference: a tilted shell of signal nodes
 * with a handful of lifted network arcs, three orbiting rings and a fine
 * calibration dial. Pointer hover lights nearby nodes and leans the tilt,
 * dragging spins the shell with inertia, and arrow keys rotate it for
 * keyboard users. Rendering pauses off-screen or on hidden tabs, caps DPR at
 * 2, and drops to a single static frame under prefers-reduced-motion (drag and
 * keys then redraw on demand). Falls back to a static SVG if 2D canvas is
 * unavailable.
 */

const IVORY: readonly [number, number, number] = [243, 241, 234];
const EMBER: readonly [number, number, number] = [255, 98, 66];
const ACID: readonly [number, number, number] = [212, 240, 91];
const BRASS: readonly [number, number, number] = [79, 124, 255];

const TONES = [IVORY, EMBER, ACID, BRASS] as const;
const BASE_TILT = -0.34;
const PERSPECTIVE = 3.6;

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface SignalNode {
  p: Vec3;
  tone: number;
  size: number;
  phase: number;
  speed: number;
}

interface SignalArc {
  a: Vec3;
  b: Vec3;
  angle: number;
  tone: number;
  lift: number;
  phase: number;
  speed: number;
}

interface OrbitRing {
  radius: number;
  tiltX: number;
  tiltZ: number;
  gear: number;
  offset: number;
  speed: number;
  tone: number;
  satPhases: [number, number];
  satSpeed: number;
}

interface GlobeApi {
  pointerDown: (event: React.PointerEvent<HTMLCanvasElement>) => void;
  pointerMove: (event: React.PointerEvent<HTMLCanvasElement>) => void;
  pointerUp: (event: React.PointerEvent<HTMLCanvasElement>) => void;
  pointerLeave: () => void;
  keyDown: (event: React.KeyboardEvent<HTMLCanvasElement>) => void;
}

function makeRng(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function buildNodes(rng: () => number): SignalNode[] {
  const count = 460;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const nodes: SignalNode[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * goldenAngle;
    const toneRoll = rng();
    const tone = toneRoll > 0.9 ? 2 : toneRoll > 0.8 ? 1 : toneRoll > 0.68 ? 3 : 0;
    nodes.push({
      p: { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius },
      tone,
      size: 1.25 + rng() * 1.45,
      phase: rng() * Math.PI * 2,
      speed: 0.7 + rng() * 1.4,
    });
  }
  return nodes;
}

function buildArcs(nodes: SignalNode[], rng: () => number): SignalArc[] {
  const arcs: SignalArc[] = [];
  let guard = 0;
  while (arcs.length < 24 && guard < 600) {
    guard++;
    const a = nodes[Math.floor(rng() * nodes.length)];
    const b = nodes[Math.floor(rng() * nodes.length)];
    if (!a || !b || a === b) continue;
    const dot = a.p.x * b.p.x + a.p.y * b.p.y + a.p.z * b.p.z;
    if (dot > 0.32 || dot < -0.45) continue;
    const toneRoll = rng();
    const tone = toneRoll > 0.72 ? 1 : toneRoll > 0.5 ? 2 : toneRoll > 0.32 ? 3 : 0;
    arcs.push({
      a: a.p,
      b: b.p,
      angle: Math.acos(clamp(dot, -1, 1)),
      tone,
      lift: 0.035 + rng() * 0.11,
      phase: rng(),
      speed: 0.055 + rng() * 0.085,
    });
  }
  return arcs;
}

function buildRings(): OrbitRing[] {
  return [
    {
      radius: 1.2,
      tiltX: 1.14,
      tiltZ: 0.4,
      gear: 0.55,
      offset: 0.2,
      speed: 0.14,
      tone: 1,
      satPhases: [0.4, 3.9],
      satSpeed: 0.26,
    },
    {
      radius: 1.42,
      tiltX: 1.37,
      tiltZ: -0.52,
      gear: 0.42,
      offset: 1.7,
      speed: -0.1,
      tone: 2,
      satPhases: [2.2, 5.1],
      satSpeed: -0.19,
    },
    {
      radius: 1.63,
      tiltX: 0.98,
      tiltZ: 0.16,
      gear: 0.3,
      offset: 3.1,
      speed: 0.07,
      tone: 3,
      satPhases: [0.9, 4.4],
      satSpeed: 0.13,
    },
  ];
}

function rotatePoint(p: Vec3, ry: number, rx: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  return {
    x: x1,
    y: p.y * cosX - z1 * sinX,
    z: p.y * sinX + z1 * cosX,
  };
}

function rotateVec(p: Vec3, axis: "x" | "y" | "z", angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  if (axis === "x") return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  if (axis === "y") return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c, z: p.z };
}

function slerpPoint(a: Vec3, b: Vec3, angle: number, t: number): Vec3 {
  if (angle < 0.0001) return a;
  const sinA = Math.sin(angle);
  const wa = Math.sin((1 - t) * angle) / sinA;
  const wb = Math.sin(t * angle) / sinA;
  return {
    x: a.x * wa + b.x * wb,
    y: a.y * wa + b.y * wb,
    z: a.z * wa + b.z * wb,
  };
}

function toneRgba(tone: number, alpha: number) {
  const [r, g, b] = TONES[tone] ?? IVORY;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function GlobeFallback() {
  return (
    <svg
      viewBox="0 0 520 520"
      role="img"
      aria-label="Static signal globe: a tilted sphere of dots, network arcs and orbiting rings."
      className="h-full w-full"
    >
      <defs>
        <radialGradient id="globe-fallback-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5c35" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#ff5c35" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#ff5c35" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="260" cy="260" r="210" fill="url(#globe-fallback-glow)" />
      <g fill="none" stroke="#ece7da">
        <circle cx="260" cy="260" r="148" strokeOpacity="0.1" />
        <ellipse cx="260" cy="260" rx="186" ry="72" stroke="#ff5c35" strokeOpacity="0.5" transform="rotate(-24 260 260)" />
        <ellipse cx="260" cy="260" rx="162" ry="56" stroke="#d7e36a" strokeOpacity="0.4" transform="rotate(38 260 260)" strokeDasharray="4 7" />
        <ellipse cx="260" cy="260" rx="200" ry="86" stroke="#c8a572" strokeOpacity="0.35" transform="rotate(78 260 260)" strokeDasharray="2 8" />
      </g>
      <g fill="#ece7da">
        {Array.from({ length: 90 }).map((_, index) => {
          const angle = index * 2.39996;
          const radius = Math.sqrt((index + 0.5) / 90) * 138;
          return (
            <circle
              key={index}
              cx={260 + Math.cos(angle) * radius}
              cy={260 + Math.sin(angle) * radius * 0.94}
              r={index % 11 === 0 ? 2 : 1.1}
              opacity={index % 7 === 0 ? 0.45 : 0.75}
            />
          );
        })}
      </g>
      <circle cx="142" cy="196" r="4" fill="#ff5c35" />
      <circle cx="382" cy="308" r="3.5" fill="#d7e36a" />
      <circle cx="300" cy="132" r="3" fill="#c8a572" />
    </svg>
  );
}

export function ContactGlobe({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion() ?? false;
  const reducedRef = useRef(false);
  const [fallback, setFallback] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<GlobeApi | null>(null);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    reducedRef.current = prefersReduced;
    redrawRef.current?.();
  }, [prefersReduced]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setFallback(true);
      return;
    }

    const rng = makeRng(20260704);
    const nodes = buildNodes(rng);
    const arcs = buildArcs(nodes, rng);
    const rings = buildRings();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let destroyed = false;
    let rafId = 0;
    let lastFrame = 0;
    let time = 0;
    let inView = true;

    const state = {
      baseY: 0.8,
      baseX: 0,
      velY: 0,
      velX: 0,
      hoverX: 0,
      hoverY: 0,
      pointerX: 0,
      pointerY: 0,
      pointerNx: 0,
      pointerNy: 0,
      pointerInside: false,
      pointerType: "mouse",
      dragging: false,
      dragId: -1,
      lastPX: 0,
      lastPY: 0,
      lastMoveAt: 0,
    };

    function draw(currentTime: number) {
      if (!ctx || width <= 0 || height <= 0) return;
      const reduced = reducedRef.current;
      const safeTime = reduced ? 0 : currentTime;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const cx = width / 2;
      const cy = height / 2;
      const R = Math.min(width, height) * 0.268;
      const ry = state.baseY + (reduced ? 0 : state.hoverY);
      const rx = BASE_TILT + state.baseX + (reduced ? 0 : state.hoverX);
      const pointerActive =
        state.pointerInside && !reduced && state.pointerType !== "touch";
      const pointerX = state.pointerX;
      const pointerY = state.pointerY;

      const project = (p: Vec3) => {
        const f = (PERSPECTIVE / (PERSPECTIVE - p.z)) * R;
        return { x: cx + p.x * f, y: cy - p.y * f, z: p.z };
      };

      // Atmosphere: warm core and a cooler acid rim offset up-right
      const emberGlow = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 2.05);
      emberGlow.addColorStop(0, "rgba(255, 92, 53, 0.13)");
      emberGlow.addColorStop(0.45, "rgba(255, 92, 53, 0.04)");
      emberGlow.addColorStop(1, "rgba(255, 92, 53, 0)");
      ctx.fillStyle = emberGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 2.05, 0, Math.PI * 2);
      ctx.fill();

      const acidX = cx + R * 0.55;
      const acidY = cy - R * 0.48;
      const acidGlow = ctx.createRadialGradient(acidX, acidY, 0, acidX, acidY, R * 1.05);
      acidGlow.addColorStop(0, "rgba(215, 227, 106, 0.08)");
      acidGlow.addColorStop(1, "rgba(215, 227, 106, 0)");
      ctx.fillStyle = acidGlow;
      ctx.beginPath();
      ctx.arc(acidX, acidY, R * 1.05, 0, Math.PI * 2);
      ctx.fill();

      // Calibration dial: rotating ticks and two accent arcs
      const dialOffset = ry * 0.22;
      for (let i = 0; i < 72; i++) {
        const major = i % 6 === 0;
        const angle = (i / 72) * Math.PI * 2 + dialOffset;
        const inner = R * (major ? 1.68 : 1.73);
        const outer = R * 1.8;
        ctx.strokeStyle = toneRgba(0, major ? 0.34 : 0.13);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
        ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
        ctx.stroke();
      }
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = toneRgba(1, 0.55);
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.8, dialOffset - 1.2, dialOffset - 0.35);
      ctx.stroke();
      ctx.strokeStyle = toneRgba(2, 0.45);
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.8, dialOffset + 2.2, dialOffset + 2.72);
      ctx.stroke();

      // Faint limb of the particle sphere
      ctx.strokeStyle = toneRgba(0, 0.09);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.03, 0, Math.PI * 2);
      ctx.stroke();

      // Orbit rings: split into front and back halves for depth
      const ringPoint = (ring: OrbitRing, t: number, radiusScale = 1) => {
        const rr = ring.radius * R * radiusScale;
        let p: Vec3 = { x: Math.cos(t) * rr, y: 0, z: Math.sin(t) * rr };
        p = rotateVec(p, "x", ring.tiltX);
        p = rotateVec(p, "z", ring.tiltZ);
        p = rotateVec(p, "y", ry * ring.gear + ring.offset + safeTime * ring.speed);
        p = rotateVec(p, "x", rx);
        return p;
      };

      for (const ring of rings) {
        const front = new Path2D();
        const back = new Path2D();
        const steps = 96;
        let previousFront = false;
        let previousBack = false;
        for (let j = 0; j <= steps; j++) {
          const t = (j / steps) * Math.PI * 2;
          const rotated = ringPoint(ring, t);
          const p = project(rotated);
          if (rotated.z >= 0) {
            if (previousFront) front.lineTo(p.x, p.y);
            else front.moveTo(p.x, p.y);
            previousFront = true;
            previousBack = false;
          } else {
            if (previousBack) back.lineTo(p.x, p.y);
            else back.moveTo(p.x, p.y);
            previousBack = true;
            previousFront = false;
          }
        }
        ctx.lineWidth = 1;
        ctx.strokeStyle = toneRgba(ring.tone, 0.15);
        ctx.stroke(back);
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = toneRgba(ring.tone, 0.46);
        ctx.stroke(front);

        // Orbiting satellites
        for (let s = 0; s < 2; s++) {
          const satPhase = ring.satPhases[s] ?? 0;
          const t = satPhase + safeTime * ring.satSpeed;
          const rotated = ringPoint(ring, t);
          if (rotated.z < -0.35) continue;
          const p = project(rotated);
          const depth = clamp((rotated.z + 0.35) / 1.35, 0, 1);
          const alpha = 0.25 + depth * 0.75;
          const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 12);
          halo.addColorStop(0, toneRgba(ring.tone, 0.42 * alpha));
          halo.addColorStop(1, toneRgba(ring.tone, 0));
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = toneRgba(ring.tone, alpha);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Sphere nodes (drawn before arcs so signal arcs sit on top)
      const scale = clamp(R / 150, 0.74, 1.25);
      for (const node of nodes) {
        const rotated = rotatePoint(node.p, ry, rx);
        if (rotated.z < -0.55) continue;
        const p = project(rotated);
        const front = rotated.z >= 0;
        const depth = clamp((rotated.z + 1) / 2, 0, 1);
        const twinkle = reduced ? 1 : 0.8 + 0.2 * Math.sin(safeTime * node.speed + node.phase);
        let alpha = front ? (0.28 + depth * 0.72) * twinkle : 0.16 * twinkle;
        let radius = node.size * scale * (front ? 0.58 + depth * 0.7 : 0.55);

        if (pointerActive) {
          const dx = p.x - pointerX;
          const dy = p.y - pointerY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 74) {
            const boost = Math.pow(1 - dist / 74, 1.5);
            radius *= 1 + boost * 1.5;
            alpha = Math.min(1, alpha + boost * 0.6);
            if (boost > 0.2) {
              ctx.fillStyle = toneRgba(node.tone, boost * 0.2);
              ctx.beginPath();
              ctx.arc(p.x, p.y, radius * 4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        ctx.fillStyle = toneRgba(node.tone, alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Lifted network arcs with travelling pulses
      for (const arc of arcs) {
        const ra = rotatePoint(arc.a, ry, rx);
        const rb = rotatePoint(arc.b, ry, rx);
        if (ra.z < -0.4 && rb.z < -0.4) continue;
        const mid3d = slerpPoint(arc.a, arc.b, arc.angle, 0.5);
        const midLocal: Vec3 = {
          x: mid3d.x * (1 + arc.lift),
          y: mid3d.y * (1 + arc.lift),
          z: mid3d.z * (1 + arc.lift),
        };
        const mid = project(rotatePoint(midLocal, ry, rx));

        let hoverBoost = 0;
        if (pointerActive) {
          const dx = mid.x - pointerX;
          const dy = mid.y - pointerY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 96) hoverBoost = Math.pow(1 - dist / 96, 1.4);
        }

        const depth = clamp((((ra.z + rb.z) / 2) + 0.4) / 1.4, 0, 1);
        const alpha = 0.12 + depth * 0.46 + hoverBoost * 0.4;

        ctx.strokeStyle = toneRgba(arc.tone, alpha);
        ctx.lineWidth = 1.05 + hoverBoost * 0.8;
        ctx.beginPath();
        const segments = 26;
        for (let j = 1; j <= segments; j++) {
          const t = j / segments;
          const base = slerpPoint(arc.a, arc.b, arc.angle, t);
          const lift = 1 + arc.lift * Math.sin(Math.PI * t);
          const q = project(
            rotatePoint({ x: base.x * lift, y: base.y * lift, z: base.z * lift }, ry, rx)
          );
          if (j === 1) ctx.moveTo(q.x, q.y);
          else ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();

        // Pulse travelling from a to b
        const pulseT = reduced ? 0 : (safeTime * arc.speed + arc.phase) % 1;
        const visiblePulse = reduced ? 0 : Math.sin(Math.PI * pulseT);
        if (visiblePulse > 0.15) {
          const base = slerpPoint(arc.a, arc.b, arc.angle, pulseT);
          const lift = 1 + arc.lift * Math.sin(Math.PI * pulseT);
          const rotated = rotatePoint(
            { x: base.x * lift, y: base.y * lift, z: base.z * lift },
            ry,
            rx
          );
          if (rotated.z > -0.25) {
            const p = project(rotated);
            const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10);
            halo.addColorStop(0, toneRgba(arc.tone, 0.55 * visiblePulse));
            halo.addColorStop(1, toneRgba(arc.tone, 0));
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = toneRgba(arc.tone, 0.95 * visiblePulse);
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Pointer locator ring — quiet, only for precise pointers
      if (pointerActive && !state.dragging) {
        ctx.strokeStyle = toneRgba(0, 0.26);
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 5]);
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    function update(dt: number) {
      state.baseY += 0.15 * dt;

      if (!state.dragging) {
        state.baseY += state.velY * dt;
        state.baseX = clamp(state.baseX + state.velX * dt, -0.75, 0.75);
        const decay = Math.exp(-3.3 * dt);
        state.velY *= decay;
        state.velX *= decay;
        if (Math.abs(state.velY) < 0.002) state.velY = 0;
        if (Math.abs(state.velX) < 0.002) state.velX = 0;
      }

      const hovering =
        state.pointerInside && !state.dragging && state.pointerType !== "touch";
      const targetHoverX = hovering ? clamp(-state.pointerNy * 0.16, -0.16, 0.16) : 0;
      const targetHoverY = hovering ? clamp(state.pointerNx * 0.1, -0.1, 0.1) : 0;
      const ease = 1 - Math.exp(-6 * dt);
      state.hoverX += (targetHoverX - state.hoverX) * ease;
      state.hoverY += (targetHoverY - state.hoverY) * ease;
    }

    function tick(now: number) {
      rafId = 0;
      if (destroyed) return;
      if (inView && !document.hidden && !reducedRef.current) {
        const dt = clamp((now - lastFrame) / 1000, 0.001, 0.05);
        lastFrame = now;
        time += dt;
        update(dt);
        draw(time);
        rafId = requestAnimationFrame(tick);
      } else {
        draw(time);
      }
    }

    function kick() {
      if (destroyed || rafId) return;
      if (inView && !document.hidden && !reducedRef.current) {
        lastFrame = performance.now();
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    }

    function resize() {
      if (!wrap || !canvas || !ctx) return;
      const rect = wrap.getBoundingClientRect();
      const cssWidth = Math.max(1, Math.round(rect.width));
      const cssHeight = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (
        cssWidth === width &&
        cssHeight === height &&
        nextDpr === dpr &&
        canvas.width > 0
      ) {
        return;
      }
      width = cssWidth;
      height = cssHeight;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      kick();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) kick();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(wrap);

    const onVisibility = () => {
      if (!document.hidden) kick();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onReducedChange = () => {
      if (reducedRef.current) {
        state.velY = 0;
        state.velX = 0;
        state.hoverX = 0;
        state.hoverY = 0;
      }
      kick();
    };
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedQuery.addEventListener("change", onReducedChange);

    // Start with a static frame immediately, then kick the loop.
    resize();
    draw(0);
    kick();

    apiRef.current = {
      pointerDown(event) {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        state.dragging = true;
        state.dragId = event.pointerId;
        state.lastPX = event.clientX;
        state.lastPY = event.clientY;
        state.lastMoveAt = performance.now();
        state.velY = 0;
        state.velX = 0;
        try {
          canvas.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is a progressive enhancement.
        }
        kick();
      },
      pointerMove(event) {
        const rect = canvas.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          state.pointerX = event.clientX - rect.left;
          state.pointerY = event.clientY - rect.top;
          state.pointerNx = clamp(
            (state.pointerX - rect.width / 2) / (rect.width / 2),
            -1,
            1
          );
          state.pointerNy = clamp(
            (state.pointerY - rect.height / 2) / (rect.height / 2),
            -1,
            1
          );
        }
        state.pointerInside = true;
        state.pointerType = event.pointerType || "mouse";

        if (state.dragging && event.pointerId === state.dragId) {
          const dx = event.clientX - state.lastPX;
          const dy = event.clientY - state.lastPY;
          const now = performance.now();
          const elapsed = Math.max(8, now - state.lastMoveAt) / 1000;
          state.baseY += dx * 0.0075;
          state.baseX = clamp(state.baseX + dy * 0.0045, -0.75, 0.75);
          if (!reducedRef.current) {
            state.velY = clamp(
              0.65 * ((dx * 0.0075) / elapsed) + 0.35 * state.velY,
              -4.5,
              4.5
            );
            state.velX = clamp(
              0.65 * ((dy * 0.0045) / elapsed) + 0.35 * state.velX,
              -2.5,
              2.5
            );
          }
          state.lastPX = event.clientX;
          state.lastPY = event.clientY;
          state.lastMoveAt = now;
          if (reducedRef.current) kick();
        } else if (reducedRef.current) {
          kick();
        }
      },
      pointerUp(event) {
        if (!state.dragging || event.pointerId !== state.dragId) return;
        state.dragging = false;
        state.dragId = -1;
        if (performance.now() - state.lastMoveAt > 90) {
          state.velY = 0;
          state.velX = 0;
        }
        if (reducedRef.current) {
          state.velY = 0;
          state.velX = 0;
          kick();
        }
        try {
          canvas.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore if capture was not granted.
        }
      },
      pointerLeave() {
        state.pointerInside = false;
        state.pointerNx = 0;
        state.pointerNy = 0;
        if (reducedRef.current) kick();
      },
      keyDown(event) {
        let handled = true;
        if (event.key === "ArrowLeft") state.baseY -= 0.22;
        else if (event.key === "ArrowRight") state.baseY += 0.22;
        else if (event.key === "ArrowUp") state.baseX = clamp(state.baseX - 0.16, -0.75, 0.75);
        else if (event.key === "ArrowDown") state.baseX = clamp(state.baseX + 0.16, -0.75, 0.75);
        else handled = false;
        if (!handled) return;
        event.preventDefault();
        state.velY = 0;
        state.velX = 0;
        if (reducedRef.current) kick();
      },
    };

    redrawRef.current = () => {
      if (reducedRef.current) {
        state.velY = 0;
        state.velX = 0;
        state.hoverX = 0;
        state.hoverY = 0;
      }
      kick();
    };

    return () => {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reducedQuery.removeEventListener("change", onReducedChange);
      apiRef.current = null;
      redrawRef.current = null;
    };
  }, []);

  if (fallback) {
    return (
      <div className={cn("relative aspect-square w-full", className)}>
        <GlobeFallback />
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={cn("relative aspect-square w-full", className)}>
      <canvas
        ref={canvasRef}
        role="img"
        tabIndex={0}
        aria-label="Interactive signal globe — a tilted sphere of ivory, ember, acid and brass nodes linked by curved network arcs and orbiting rings. Drag or use the arrow keys to rotate it."
        onPointerDown={(event) => apiRef.current?.pointerDown(event)}
        onPointerMove={(event) => apiRef.current?.pointerMove(event)}
        onPointerUp={(event) => apiRef.current?.pointerUp(event)}
        onPointerCancel={(event) => apiRef.current?.pointerUp(event)}
        onPointerLeave={() => apiRef.current?.pointerLeave()}
        onKeyDown={(event) => apiRef.current?.keyDown(event)}
        className="block h-full w-full cursor-grab touch-pan-y select-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ember/70 active:cursor-grabbing"
      />
    </div>
  );
}
