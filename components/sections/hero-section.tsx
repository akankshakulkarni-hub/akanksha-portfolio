"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HeroTileGlobe } from "@/components/hero/hero-tile-globe";
import { Container } from "@/components/layout/container";
import { SITE_META } from "@/data/site";
import { EDITORIAL_EASE } from "@/lib/motion";

/**
 * Balanced, warm, playful studio hero:
 * - Left: calm, properly scaled introduction + single canonical positioning statement
 * - Right: compact 48-panel spherical HeroTileGlobe replacing the original diagram
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-var(--header-height))] flex-col justify-between overflow-x-clip bg-obsidian text-ivory"
    >
      {/* Subtle tonal atmosphere (no neon, no harsh blobs) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-lines opacity-45" />
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute right-[4%] top-[8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(88,169,161,0.12),transparent_68%)]" />
        <div className="absolute bottom-[-8%] left-[-6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(217,100,65,0.1),transparent_66%)]" />
      </div>

      <Container className="relative z-10 my-auto py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial introduction */}
          <div className="space-y-6 lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 font-mono text-xs text-ivory/70"
            >
              <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
              <span>{SITE_META.locationNote}</span>
            </motion.p>

            <h1 id="hero-heading" className="space-y-0.5">
              <span className="block overflow-hidden pb-2.5 pt-0.5 -mb-1.5">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="block font-display text-[clamp(2.35rem,4.6vw,3.95rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ivory"
                >
                  Akanksha
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2.5 pt-0.5 -mb-1.5">
                <motion.span
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="block font-display text-[clamp(2.35rem,4.6vw,3.95rem)] font-bold leading-[1.12] tracking-[-0.03em] text-terracotta"
                >
                  Kulkarni
                </motion.span>
              </span>
            </h1>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
              className="h-px w-20 origin-left bg-brass/70"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: EDITORIAL_EASE }}
              className="max-w-[44ch] text-[1.125rem] leading-[1.52] text-ivory/92 sm:text-[1.25rem]"
            >
              Product-minded technologist building at the intersection of AI,
              software and business.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: EDITORIAL_EASE }}
              className="max-w-[48ch] text-[15px] leading-[1.72] text-ivory/65"
            >
              I enjoy turning vague, tricky ideas into structured software —
              connecting applied AI, solid engineering, and practical judgment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-terracotta px-5 py-2.5 font-mono text-[12.5px] font-medium text-ink transition-colors hover:bg-teal"
              >
                <span>Explore projects</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-ivory/25 px-5 py-2.5 font-mono text-[12.5px] text-ivory/85 transition-colors hover:border-teal hover:text-teal"
              >
                <span>About me</span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right compact 48-panel spherical 3D tile globe */}
          <div className="lg:col-span-6">
            <HeroTileGlobe />
          </div>
        </div>
      </Container>

      {/* Quiet bottom chapter indicator */}
      <Container className="relative z-10 flex items-center justify-between gap-4 border-t border-ivory/10 py-5 font-mono text-[11px] text-ivory/45">
        <span>Scroll to explore</span>
        <div className="flex items-center gap-5">
          <Link href="/education" className="transition-colors hover:text-teal">
            Education
          </Link>
          <Link href="/experience" className="transition-colors hover:text-terracotta">
            Experience
          </Link>
        </div>
      </Container>
    </section>
  );
}
