"use client";

import { motion, useReducedMotion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Custom animated SVG visual language representing Akanksha's core domains.
 * Strictly geometric line work and meaningful node relationships — zero blobs.
 */

export function OrbitTriadGlyph({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      {/* Subtle architectural crosshairs */}
      <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 6">
        <line x1="140" y1="16" x2="140" y2="264" />
        <line x1="16" y1="140" x2="264" y2="140" />
      </g>

      {/* Outer orbital ring */}
      <motion.circle
        cx="140"
        cy="140"
        r="102"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        style={{ originX: "140px", originY: "140px" }}
      />

      {/* Connecting triangle */}
      <motion.path
        d="M140 58 L212 182 L68 182 Z"
        stroke="var(--ember)"
        strokeWidth="1.25"
        strokeOpacity="0.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
      />

      {/* Secondary rotated geometry */}
      <circle cx="140" cy="140" r="46" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />

      {/* Domain nodes */}
      <g>
        <circle cx="140" cy="58" r="10" fill="var(--surface)" stroke="var(--ember)" strokeWidth="2" />
        <circle cx="140" cy="58" r="3.5" fill="var(--ember)" />
        <text
          x="140"
          y="36"
          textAnchor="middle"
          fill="currentColor"
          className="font-mono text-[10px]"
          opacity="0.78"
        >
          AI
        </text>
      </g>
      <g>
        <circle cx="212" cy="182" r="10" fill="var(--surface)" stroke="var(--acid)" strokeWidth="2" />
        <circle cx="212" cy="182" r="3.5" fill="var(--acid)" />
        <text
          x="222"
          y="208"
          textAnchor="middle"
          fill="currentColor"
          className="font-mono text-[10px]"
          opacity="0.78"
        >
          Software
        </text>
      </g>
      <g>
        <circle cx="68" cy="182" r="10" fill="var(--surface)" stroke="var(--brass)" strokeWidth="2" />
        <circle cx="68" cy="182" r="3.5" fill="var(--brass)" />
        <text
          x="58"
          y="208"
          textAnchor="middle"
          fill="currentColor"
          className="font-mono text-[10px]"
          opacity="0.78"
        >
          Business
        </text>
      </g>

      {/* Center pulse */}
      <circle cx="140" cy="140" r="6" fill="var(--acid)" />
      {!reduceMotion && (
        <motion.circle
          cx="140"
          cy="140"
          r="6"
          stroke="var(--acid)"
          strokeWidth="1.5"
          animate={{ r: [6, 20], opacity: [0.7, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </svg>
  );
}

/**
 * Signal dial — concentric broken orbit arcs used as the closing-CTA motif.
 * Pure geometry; the outer group rotates slowly unless reduced motion is on.
 */
export function SignalRingsGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      {/* Calibration crosshairs */}
      <g stroke="var(--ivory)" strokeOpacity="0.1" strokeWidth="1">
        <line x1="210" y1="14" x2="210" y2="406" />
        <line x1="14" y1="210" x2="406" y2="210" />
      </g>

      <g className="hero-orbit" style={{ transformOrigin: "210px 210px" }}>
        <circle
          cx="210"
          cy="210"
          r="192"
          stroke="var(--ivory)"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="2 9"
        />
        <circle
          cx="210"
          cy="210"
          r="164"
          stroke="var(--ember)"
          strokeWidth="1.5"
          strokeDasharray="150 40 60 40"
          strokeLinecap="round"
        />
        <circle
          cx="210"
          cy="210"
          r="134"
          stroke="var(--ivory)"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle
          cx="210"
          cy="210"
          r="98"
          stroke="var(--acid)"
          strokeWidth="1.5"
          strokeDasharray="36 22 8 22"
          strokeLinecap="round"
        />
        <circle
          cx="210"
          cy="210"
          r="62"
          stroke="var(--brass)"
          strokeOpacity="0.75"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <circle cx="210" cy="46" r="5" fill="var(--ember)" />
        <circle cx="308" cy="112" r="3.5" fill="var(--ivory)" />
        <circle cx="112" cy="308" r="4" fill="var(--acid)" />
        <circle cx="210" cy="272" r="3" fill="var(--brass)" />
      </g>

      {/* Center mark: four-point compass star */}
      <path
        d="M210 172 L218 202 L248 210 L218 218 L210 248 L202 218 L172 210 L202 202 Z"
        fill="var(--ivory)"
      />
      <circle cx="210" cy="210" r="5" fill="var(--ember)" />
    </svg>
  );
}

export function SignalBridgeGraphic({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-full", className)}
    >
      <line x1="20" y1="60" x2="340" y2="60" stroke="currentColor" strokeOpacity="0.18" />
      <motion.path
        d="M20 60 C 90 12, 130 108, 180 60 C 230 12, 270 108, 340 60"
        stroke="var(--ember)"
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
      />
      <motion.path
        d="M20 60 C 90 98, 130 22, 180 60 C 230 98, 270 22, 340 60"
        stroke="var(--ivory)"
        strokeWidth="1.1"
        strokeOpacity="0.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.25, delay: 0.15, ease: EDITORIAL_EASE }}
      />
      {[20, 180, 340].map((cx, i) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="60"
            r="6"
            fill={i === 1 ? "var(--acid)" : "var(--bg)"}
            stroke={i === 0 ? "var(--ember)" : i === 1 ? "var(--acid)" : "var(--brass)"}
            strokeWidth="2"
          />
          {!reduceMotion && i === 1 && (
            <motion.circle
              cx={cx}
              cy="60"
              r="6"
              stroke="var(--acid)"
              strokeWidth="1.2"
              animate={{ r: [6, 18], opacity: [0.7, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
