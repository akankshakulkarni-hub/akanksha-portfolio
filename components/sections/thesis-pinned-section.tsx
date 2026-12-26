"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Container } from "@/components/layout/container";
import { THESIS_PILLARS } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Contrasting ink band on the paper page: three working pillars that anchor
 * the homepage rhythm before the project shelf.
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
            <p className="text-mono-label text-vermilion-on-ink">How I think</p>
            <h2
              id="thesis-heading"
              className="text-display-section text-contrast-fg"
            >
              Good technology starts with{" "}
              <span className="text-vermilion-on-ink">clarity</span>, not just
              code.
            </h2>
          </div>

          <p className="max-w-[48ch] text-base leading-[1.7] text-contrast-muted lg:col-span-5">
            I learn by building — moving between applied AI, data, software,
            and the business questions that decide whether a system is actually
            useful. Three lenses keep showing up in the work.
          </p>
        </div>

        {/* Asymmetrical 3-column editorial pillars */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {THESIS_PILLARS.map((pillar, idx) => (
            <ScrollReveal
              key={pillar.id}
              delay={idx * 0.08}
              className={cn(
                "group flex flex-col justify-between gap-8 rounded-lg border border-contrast-border p-7 transition-transform duration-300 hover:-translate-y-1",
                idx === 0 && "md:mt-0",
                idx === 1 && "md:mt-6",
                idx === 2 && "md:mt-12"
              )}
            >
              <div className="space-y-4">
                <p
                  className={cn(
                    "font-mono text-[10.5px] font-medium",
                    pillar.tone === "vermilion" && "text-vermilion-on-ink",
                    pillar.tone === "bottle" && "text-bottle-on-ink",
                    pillar.tone === "ink" && "text-contrast-fg"
                  )}
                >
                  {pillar.index} · {pillar.title}
                </p>

                <h3 className="font-display text-3xl leading-[1.1] text-contrast-fg">
                  {pillar.headline}
                </h3>

                <p className="text-sm leading-[1.7] text-contrast-muted">
                  {pillar.description}
                </p>
              </div>

              <div className="border-t border-contrast-border pt-5">
                <Link
                  href={`/work/${pillar.linkedProjectSlug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-contrast-fg transition-colors hover:text-vermilion-on-ink"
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
