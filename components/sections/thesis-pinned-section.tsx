"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Container } from "@/components/layout/container";
import { THESIS_PILLARS } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Contrasting editorial band:
 * Warm White (#F4F2EA) inside Dark Mode / Midnight (#101522) inside Light Mode.
 * Gives the homepage a crisp studio rhythm rather than a single flat canvas.
 */
export function ThesisPinnedSection() {
  return (
    <section
      id="thesis"
      aria-labelledby="thesis-heading"
      className="bg-contrast-bg text-contrast-fg"
    >
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="grid gap-10 border-b border-contrast-border pb-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-mono-label flex items-center gap-3 text-contrast-muted">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              <span>01 / Introduction &amp; Thesis</span>
            </p>
            <h2
              id="thesis-heading"
              className="text-display-section text-contrast-fg"
            >
              Good technology starts with{" "}
              <em className="italic text-cobalt">clarity</em>, not just code.
            </h2>
          </div>

          <p className="max-w-[48ch] text-base leading-[1.7] text-contrast-muted lg:col-span-5">
            I approach projects across three lenses — how intelligent systems
            reason, how software stays resilient, and how product and business
            decisions actually serve people.
          </p>
        </div>

        {/* Asymmetrical 3-column editorial pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {THESIS_PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={pillar.id}
              delay={idx * 0.08}
              className={cn(
                "group flex flex-col justify-between gap-8 rounded-2xl border border-contrast-border p-7 transition-all duration-300 hover:-translate-y-1",
                idx === 0 && "md:mt-0",
                idx === 1 && "md:mt-6",
                idx === 2 && "md:mt-12"
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.13em]",
                      pillar.tone === "cobalt" && "bg-cobalt text-paper",
                      pillar.tone === "citrus" && "bg-citrus text-midnight",
                      pillar.tone === "coral" && "bg-coral text-midnight"
                    )}
                  >
                    {pillar.index} · {pillar.title}
                  </span>
                </div>

                <h3 className="font-editorial text-3xl leading-[1.1] text-contrast-fg">
                  {pillar.headline}
                </h3>

                <p className="text-sm leading-[1.7] text-contrast-muted">
                  {pillar.description}
                </p>
              </div>

              <div className="space-y-4 border-t border-contrast-border pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {pillar.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-contrast-border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-contrast-muted"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/work/${pillar.linkedProjectSlug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-contrast-fg transition-colors hover:text-cobalt"
                >
                  <span>See {pillar.linkedProjectLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
