"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";

/**
 * Custom interactive 3D kinetic sculpture representing connected ideas,
 * engineering structure, and craft. Built with pure CSS 3D perspective +
 * layered SVG planes — zero WebGL failure risk, instant paint, 60fps, and
 * pauses cleanly under prefers-reduced-motion.
 */
export function KineticSculpture() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 75, damping: 18, mass: 0.8 });
  const springY = useSpring(pointerY, { stiffness: 75, damping: 18, mass: 0.8 });

  const tiltY = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const tiltX = useTransform(springY, [-0.5, 0.5], [16, -16]);
  const coreShiftX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const coreShiftY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      aria-hidden="true"
      className="sculpture-stage relative mx-auto flex aspect-square w-full max-w-[440px] select-none items-center justify-center sm:max-w-[480px]"
    >
      {/* Subtle grounded pedestal shadow */}
      <div className="pointer-events-none absolute bottom-6 h-12 w-3/5 rounded-full bg-black/35 blur-2xl" />

      {/* 3D tilting sculptural assembly */}
      <motion.div
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.14, ease: EDITORIAL_EASE }}
        style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
        className="sculpture-3d relative flex h-full w-full items-center justify-center"
      >
        {/* Layer 1: Outer brass & ivory calibration halo */}
        <div
          className="absolute inset-[6%]"
          style={{ transform: "translateZ(-24px)" }}
        >
          <div className="sculpture-spin h-full w-full">
            <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
              <circle
                cx="200"
                cy="200"
                r="182"
                stroke="#f4efe6"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <circle
                cx="200"
                cy="200"
                r="164"
                stroke="#c9ab7a"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="3 10"
              />
              {/* Meridian ticks */}
              {[0, 90, 180, 270].map((deg) => (
                <line
                  key={deg}
                  x1="200"
                  y1="10"
                  x2="200"
                  y2="28"
                  stroke="#c9ab7a"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                  transform={`rotate(${deg} 200 200)`}
                />
              ))}
              {/* Outer satellite dot */}
              <circle cx="200" cy="36" r="5" fill="#d96441" />
              <circle cx="364" cy="200" r="3.5" fill="#f4efe6" fillOpacity="0.75" />
            </svg>
          </div>
        </div>

        {/* Layer 2: Mineral teal tilted plane */}
        <div
          className="absolute inset-[13%]"
          style={{ transform: "rotateX(62deg) rotateZ(-18deg) translateZ(20px)" }}
        >
          <div className="sculpture-spin-rev h-full w-full">
            <svg viewBox="0 0 340 340" fill="none" className="h-full w-full">
              <circle
                cx="170"
                cy="170"
                r="146"
                stroke="#4f7cff"
                strokeWidth="3.5"
                strokeOpacity="0.92"
                strokeDasharray="320 120"
              />
              <circle
                cx="170"
                cy="170"
                r="134"
                stroke="#2dd4bf"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
              <circle cx="170" cy="24" r="7" fill="#d4f05b" />
            </svg>
          </div>
        </div>

        {/* Layer 3: Electric coral counter-tilted architectural ring */}
        <div
          className="absolute inset-[18%]"
          style={{ transform: "rotateY(54deg) rotateX(24deg) translateZ(34px)" }}
        >
          <div className="sculpture-spin h-full w-full">
            <svg viewBox="0 0 300 300" fill="none" className="h-full w-full">
              <circle
                cx="150"
                cy="150"
                r="128"
                stroke="#ff6242"
                strokeWidth="4"
                strokeOpacity="0.95"
                strokeDasharray="210 90 120 80"
              />
              <circle
                cx="150"
                cy="150"
                r="112"
                stroke="#f3f1ea"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <circle cx="278" cy="150" r="6" fill="#f3f1ea" />
            </svg>
          </div>
        </div>

        {/* Layer 4: Inner dimensional faceted core */}
        <motion.div
          style={
            reduceMotion
              ? { transform: "translateZ(68px)" }
              : { x: coreShiftX, y: coreShiftY, transform: "translateZ(68px)" }
          }
          className="relative flex h-[40%] w-[40%] items-center justify-center"
        >
          <svg
            viewBox="0 0 180 180"
            fill="none"
            className="h-full w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <linearGradient id="facet-left" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f3f1ea" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#cfd3df" stopOpacity="0.88" />
              </linearGradient>
              <linearGradient id="facet-right" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4f7cff" />
                <stop offset="100%" stopColor="#1e3682" />
              </linearGradient>
              <linearGradient id="facet-top" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ff795c" />
                <stop offset="100%" stopColor="#c93e22" />
              </linearGradient>
            </defs>

            {/* Isometric sculpted architectural block */}
            {/* Top diamond face */}
            <polygon
              points="90,18 156,56 90,94 24,56"
              fill="url(#facet-top)"
            />
            {/* Left face */}
            <polygon
              points="24,56 90,94 90,162 24,124"
              fill="url(#facet-left)"
            />
            {/* Right face */}
            <polygon
              points="90,94 156,56 156,124 90,162"
              fill="url(#facet-right)"
            />
            {/* Crisp bevel highlight edges */}
            <path
              d="M24 56 L90 94 L156 56 M90 94 L90 162"
              stroke="#fcf9f3"
              strokeOpacity="0.55"
              strokeWidth="1.25"
            />
            {/* Brass corner pin */}
            <circle cx="90" cy="94" r="3.5" fill="#141918" stroke="#c9ab7a" strokeWidth="1.5" />
          </svg>
        </motion.div>

        {/* Quiet corner coordinate label */}
        <span className="pointer-events-none absolute bottom-2 right-4 font-mono text-[10.5px] tracking-[0.12em] text-ivory/40">
          AI · SW · PRODUCT
        </span>
      </motion.div>
    </div>
  );
}
