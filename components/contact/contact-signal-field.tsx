"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface OrbitDef {
  rx: number;        // semi-major axis ratio relative to minDim
  ry: number;        // semi-minor axis ratio
  tilt: number;      // plane roll in radians
  pitch: number;     // 3D pitch in radians
  speed: number;     // angular velocity
  phase: number;
  color: [number, number, number];
  packetCount: number;
  strokeAlpha: number;
  width: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  color: [number, number, number];
}

interface OutboundPulse {
  r: number;
  maxR: number;
  alpha: number;
}

const ORBITS: OrbitDef[] = [
  {
    rx: 0.43,
    ry: 0.16,
    tilt: -0.34,
    pitch: 0.55,
    speed: 0.00055,
    phase: 0.4,
    color: [255, 98, 66], // Electric Coral
    packetCount: 2,
    strokeAlpha: 0.36,
    width: 1.5,
  },
  {
    rx: 0.36,
    ry: 0.22,
    tilt: 0.52,
    pitch: -0.45,
    speed: -0.00042,
    phase: 2.1,
    color: [243, 241, 234], // Warm Ivory
    packetCount: 1,
    strokeAlpha: 0.26,
    width: 1.25,
  },
  {
    rx: 0.29,
    ry: 0.12,
    tilt: -0.82,
    pitch: 0.38,
    speed: 0.00072,
    phase: 4.0,
    color: [212, 240, 91], // Acid Lime
    packetCount: 1,
    strokeAlpha: 0.24,
    width: 1.15,
  },
];

// Relay anchor angles along the three orbits (Chennai / Pune / open line metaphor)
const ANCHORS = [
  { orbit: 0, angle: 0.6, label: "CHN" },
  { orbit: 0, angle: 3.7, label: "PNQ" },
  { orbit: 1, angle: 1.9, label: "MSG" },
];

function projectOrbitPoint(
  angle: number,
  orbit: OrbitDef,
  minDim: number,
  cx: number,
  cy: number,
  parX: number,
  parY: number
) {
  const a = orbit.rx * minDim;
  const b = orbit.ry * minDim;
  const cosT = Math.cos(orbit.tilt + parX * 0.08);
  const sinT = Math.sin(orbit.tilt + parX * 0.08);

  const px = a * Math.cos(angle);
  const pyFlat = b * Math.sin(angle);
  const pz = Math.sin(angle) * Math.sin(orbit.pitch + parY * 0.25) * a * 0.72;

  const rx = px * cosT - pyFlat * sinT;
  const ry = px * sinT + pyFlat * cosT;

  const persp = 900 / (900 - pz);
  return {
    x: cx + rx * persp + parX * (pz * 0.09),
    y: cy + ry * persp + parY * (pz * 0.05),
    z: pz,
    scale: persp,
  };
}

/**
 * Cinematic spatial communication sculpture ("Orbital Relay Horizon").
 * Replaces the generic spinning sphere diagram on /contact with layered
 * perspective depth, an eclipse focal aperture, swept orbital relay ribbons,
 * traveling light packets with comet wakes, pointer parallax, and interactive
 * outbound signal pulses on click/Space/Enter.
 */
export function ContactSignalField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const startTime = performance.now();

    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const ripples: Ripple[] = [];
    const pulses: OutboundPulse[] = [];
    const lastAnchorHit = new Map<number, number>();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const spawnPulse = () => {
      const minDim = Math.min(width, height);
      pulses.push({
        r: minDim * 0.08,
        maxR: minDim * 0.56,
        alpha: 0.72,
      });
    };

    const drawHorizonArcs = (cx: number, cy: number, minDim: number, parX: number, parY: number) => {
      ctx.save();
      const baseY = cy + minDim * 0.14 + parY * 8;
      for (let i = 1; i <= 5; i++) {
        const radiusX = minDim * (0.14 + i * 0.11);
        const radiusY = radiusX * 0.24;
        const alpha = Math.max(0.025, 0.11 - i * 0.016);
        ctx.beginPath();
        ctx.ellipse(
          cx + parX * (i * 2.5),
          baseY + i * minDim * 0.032,
          radiusX,
          radiusY,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = `rgba(243,241,234,${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawOrbitHalf = (
      orbit: OrbitDef,
      minDim: number,
      cx: number,
      cy: number,
      parX: number,
      parY: number,
      front: boolean
    ) => {
      const [r, g, b] = orbit.color;
      const steps = 120;
      let drawing = false;

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const angle = (i / steps) * Math.PI * 2;
        const pt = projectOrbitPoint(angle, orbit, minDim, cx, cy, parX, parY);
        const matchesHalf = front ? pt.z >= 0 : pt.z < 0;

        if (matchesHalf) {
          if (!drawing) {
            ctx.moveTo(pt.x, pt.y);
            drawing = true;
          } else {
            ctx.lineTo(pt.x, pt.y);
          }
        } else {
          drawing = false;
        }
      }

      const alpha = front ? orbit.strokeAlpha : orbit.strokeAlpha * 0.34;
      ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
      ctx.lineWidth = front ? orbit.width : orbit.width * 0.72;
      ctx.stroke();
    };

    const drawEclipseCore = (
      cx: number,
      cy: number,
      minDim: number,
      elapsed: number,
      parX: number,
      parY: number
    ) => {
      const breathe = reduceMotion ? 0 : Math.sin(elapsed * 0.0012) * 0.025;
      const coreR = minDim * (0.115 + breathe * 0.25);
      const gx = cx + parX * 6;
      const gy = cy + parY * 4;

      // Outer atmospheric corona
      const corona = ctx.createRadialGradient(gx, gy, coreR * 0.55, gx, gy, coreR * 2.5);
      corona.addColorStop(0, "rgba(255,98,66,0.28)");
      corona.addColorStop(0.35, "rgba(255,98,66,0.08)");
      corona.addColorStop(0.65, "rgba(79,124,255,0.04)");
      corona.addColorStop(1, "rgba(9,11,15,0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(gx, gy, coreR * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Subtle rim ring
      ctx.beginPath();
      ctx.arc(gx, gy, coreR * 1.03, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(243,241,234,0.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Offset warm crescent light along top-right limb
      const rim = ctx.createLinearGradient(gx - coreR, gy + coreR, gx + coreR, gy - coreR);
      rim.addColorStop(0, "rgba(9,11,15,0.98)");
      rim.addColorStop(0.62, "rgba(18,22,30,0.96)");
      rim.addColorStop(0.88, "rgba(255,98,66,0.52)");
      rim.addColorStop(1, "rgba(243,241,234,0.75)");
      ctx.beginPath();
      ctx.arc(gx, gy, coreR, 0, Math.PI * 2);
      ctx.fillStyle = rim;
      ctx.fill();

      // Deep dark iris center
      ctx.beginPath();
      ctx.arc(gx - coreR * 0.08, gy + coreR * 0.06, coreR * 0.84, 0, Math.PI * 2);
      ctx.fillStyle = "#090b0f";
      ctx.fill();

      // Center precision crosshair dot
      ctx.beginPath();
      ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(212,240,91,0.85)";
      ctx.fill();
    };

    const drawPackets = (
      elapsed: number,
      minDim: number,
      cx: number,
      cy: number,
      parX: number,
      parY: number,
      frontPass: boolean
    ) => {
      ORBITS.forEach((orbit, oi) => {
        const [r, g, b] = orbit.color;
        for (let p = 0; p < orbit.packetCount; p++) {
          const baseAngle =
            orbit.phase +
            (p / orbit.packetCount) * Math.PI * 2 +
            (reduceMotion ? 0 : elapsed * orbit.speed);

          const head = projectOrbitPoint(baseAngle, orbit, minDim, cx, cy, parX, parY);
          const inFront = head.z >= 0;
          if (inFront !== frontPass) continue;

          // Tapered comet wake
          const trailSteps = 22;
          for (let s = trailSteps; s >= 1; s--) {
            const lagAngle = baseAngle - (orbit.speed >= 0 ? 1 : -1) * s * 0.032;
            const prevAngle = lagAngle - (orbit.speed >= 0 ? 1 : -1) * 0.032;
            const aPt = projectOrbitPoint(lagAngle, orbit, minDim, cx, cy, parX, parY);
            const bPt = projectOrbitPoint(prevAngle, orbit, minDim, cx, cy, parX, parY);
            const fade = (1 - s / trailSteps) * (frontPass ? 0.72 : 0.25);
            ctx.beginPath();
            ctx.moveTo(bPt.x, bPt.y);
            ctx.lineTo(aPt.x, aPt.y);
            ctx.strokeStyle = `rgba(${r},${g},${b},${fade.toFixed(3)})`;
            ctx.lineWidth = (1 - s / trailSteps) * (frontPass ? 2.8 : 1.5);
            ctx.stroke();
          }

          // Luminous packet head
          const glowR = frontPass ? 12 : 7;
          const halo = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, glowR);
          halo.addColorStop(0, `rgba(255,255,255,${frontPass ? 0.95 : 0.45})`);
          halo.addColorStop(0.35, `rgba(${r},${g},${b},${frontPass ? 0.75 : 0.28})`);
          halo.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(head.x, head.y, glowR, 0, Math.PI * 2);
          ctx.fill();

          // Check proximity to relay anchors to emit subtle echo ripple
          if (!reduceMotion && frontPass) {
            ANCHORS.forEach((anchor, ai) => {
              if (anchor.orbit !== oi) return;
              const diff = Math.abs(
                Math.atan2(
                  Math.sin(baseAngle - anchor.angle),
                  Math.cos(baseAngle - anchor.angle)
                )
              );
              const last = lastAnchorHit.get(ai) ?? 0;
              if (diff < 0.08 && elapsed - last > 1400) {
                lastAnchorHit.set(ai, elapsed);
                const apt = projectOrbitPoint(anchor.angle, orbit, minDim, cx, cy, parX, parY);
                ripples.push({
                  x: apt.x,
                  y: apt.y,
                  r: 4,
                  maxR: 34,
                  alpha: 0.55,
                  color: orbit.color,
                });
              }
            });
          }
        }
      });
    };

    const drawAnchors = (
      minDim: number,
      cx: number,
      cy: number,
      parX: number,
      parY: number
    ) => {
      ANCHORS.forEach((anchor) => {
        const orbit = ORBITS[anchor.orbit];
        const pt = projectOrbitPoint(anchor.angle, orbit, minDim, cx, cy, parX, parY);
        const [r, g, b] = orbit.color;
        const alpha = pt.z >= 0 ? 0.9 : 0.4;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.z >= 0 ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.fill();

        ctx.font = '500 9.5px "IBM Plex Mono", ui-monospace, monospace';
        ctx.fillStyle = `rgba(243,241,234,${pt.z >= 0 ? 0.68 : 0.3})`;
        ctx.fillText(anchor.label, pt.x + 8, pt.y + 3);
      });
    };

    const render = (now: number) => {
      const elapsed = now - startTime;
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.055;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.055;

      const cx = width * 0.5;
      const cy = height * 0.47;
      const minDim = Math.min(width, height);
      const parX = pointerCurrent.x;
      const parY = pointerCurrent.y;

      ctx.clearRect(0, 0, width, height);

      // Background subtle vertical atmospheric wash
      const bg = ctx.createRadialGradient(
        cx,
        cy,
        minDim * 0.06,
        cx,
        cy,
        minDim * 0.62
      );
      bg.addColorStop(0, "rgba(25,31,46,0.46)");
      bg.addColorStop(0.55, "rgba(12,15,20,0.16)");
      bg.addColorStop(1, "rgba(9,11,15,0)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // 1. Perspective horizon arcs receding into depth
      drawHorizonArcs(cx, cy, minDim, parX, parY);

      // 2. Back halves of the 3D orbital ribbons + back packets
      ORBITS.forEach((orbit) => drawOrbitHalf(orbit, minDim, cx, cy, parX, parY, false));
      drawPackets(elapsed, minDim, cx, cy, parX, parY, false);

      // 3. Central luminous eclipse aperture (occludes back ribbons!)
      drawEclipseCore(cx, cy, minDim, elapsed, parX, parY);

      // 4. Front halves of the orbital ribbons + front packets + relay markers
      ORBITS.forEach((orbit) => drawOrbitHalf(orbit, minDim, cx, cy, parX, parY, true));
      drawPackets(elapsed, minDim, cx, cy, parX, parY, true);
      drawAnchors(minDim, cx, cy, parX, parY);

      // 5. Echo ripples from anchor crossings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.55;
        rp.alpha *= 0.96;
        const [r, g, b] = rp.color;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r},${g},${b},${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        if (rp.r >= rp.maxR || rp.alpha < 0.02) ripples.splice(i, 1);
      }

      // 6. Interactive outbound signal pulses triggered on click / Enter / Space
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pl = pulses[i];
        pl.r += 3.6;
        pl.alpha *= 0.962;
        ctx.beginPath();
        ctx.ellipse(
          cx + parX * 5,
          cy + parY * 4,
          pl.r,
          pl.r * 0.68,
          -0.24,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = `rgba(255,98,66,${pl.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        if (pl.r >= pl.maxR || pl.alpha < 0.02) pulses.splice(i, 1);
      }

      if (!reduceMotion || pulses.length > 0 || ripples.length > 0) {
        rafId = requestAnimationFrame(render);
      }
    };

    render(performance.now());

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerTarget.x = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      pointerTarget.y = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
    };

    const onPointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const onClick = () => {
      spawnPulse();
      if (reduceMotion) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(render);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        spawnPulse();
      }
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);
    canvas.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("keydown", onKeyDown);
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      tabIndex={0}
      role="img"
      aria-label="Interactive orbital relay horizon visual. Move pointer to shift perspective or click to send a signal pulse."
      className={className ? `cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-coral ${className}` : "h-full w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-coral"}
    />
  );
}
