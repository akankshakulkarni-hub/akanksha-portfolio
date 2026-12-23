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
      <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="3 6">
        <line x1="140" y1="16" x2="140" y2="264" />
        <line x1="16" y1="140" x2="264" y2="140" />
      </g>

      {/* Outer orbital ring */}
      <motion.circle
        cx="140"
        cy="140"
        r="102"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeDasharray="4 6"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        style={{ originX: "140px", originY: "140px" }}
      />

      {/* Connecting triangle */}
      <motion.path
        d="M140 58 L212 182 L68 182 Z"
        stroke="var(--cobalt)"
        strokeWidth="1.25"
        strokeOpacity="0.7"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
      />

      {/* Secondary rotated geometry */}
      <circle cx="140" cy="140" r="46" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />

      {/* Domain nodes */}
      <g>
        <circle cx="140" cy="58" r="10" fill="var(--bg)" stroke="var(--cobalt)" strokeWidth="2" />
        <circle cx="140" cy="58" r="3.5" fill="var(--cobalt)" />
        <text
          x="140"
          y="36"
          textAnchor="middle"
          fill="currentColor"
          className="font-mono text-[9px] uppercase tracking-[0.16em]"
          opacity="0.7"
        >
          AI
        </text>
      </g>
      <g>
        <circle cx="212" cy="182" r="10" fill="var(--bg)" stroke="var(--citrus)" strokeWidth="2" />
        <circle cx="212" cy="182" r="3.5" fill="var(--citrus)" />
        <text
          x="222"
          y="208"
          textAnchor="middle"
          fill="currentColor"
          className="font-mono text-[9px] uppercase tracking-[0.16em]"
          opacity="0.7"
        >
          Software
        </text>
      </g>
      <g>
        <circle cx="68" cy="182" r="10" fill="var(--bg)" stroke="var(--coral)" strokeWidth="2" />
        <circle cx="68" cy="182" r="3.5" fill="var(--coral)" />
        <text
          x="58"
          y="208"
          textAnchor="middle"
          fill="currentColor"
          className="font-mono text-[9px] uppercase tracking-[0.16em]"
          opacity="0.7"
        >
          Business
        </text>
      </g>

      {/* Center pulse */}
      <circle cx="140" cy="140" r="6" fill="var(--citrus)" />
      {!reduceMotion && (
        <motion.circle
          cx="140"
          cy="140"
          r="6"
          stroke="var(--citrus)"
          strokeWidth="1.5"
          animate={{ r: [6, 20], opacity: [0.8, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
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
      <line x1="20" y1="60" x2="340" y2="60" stroke="currentColor" strokeOpacity="0.16" />
      <motion.path
        d="M20 60 C 90 12, 130 108, 180 60 C 230 12, 270 108, 340 60"
        stroke="var(--cobalt)"
        strokeWidth="1.6"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
      />
      <motion.path
        d="M20 60 C 90 98, 130 22, 180 60 C 230 98, 270 22, 340 60"
        stroke="var(--coral)"
        strokeWidth="1.1"
        strokeOpacity="0.6"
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
            fill={i === 1 ? "var(--citrus)" : "var(--bg)"}
            stroke={i === 0 ? "var(--cobalt)" : i === 1 ? "var(--citrus)" : "var(--coral)"}
            strokeWidth="2"
          />
          {!reduceMotion && i === 1 && (
            <motion.circle
              cx={cx}
              cy="60"
              r="6"
              stroke="var(--citrus)"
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
