import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";
import { Tag } from "@/components/ui/tag";
import { EXPERIENCE_ITEMS } from "@/data/experience";

export function ExperienceLedger() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-bg py-20 sm:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              <span>04 / Experience Snapshot</span>
            </p>
            <h2 id="experience-heading" className="text-display-section text-fg">
              Practical experience &amp;{" "}
              <em className="italic text-coral">involvement</em>.
            </h2>
          </div>

          <EditorialLink href="/experience" variant="ghost">
            Full Experience &amp; Certifications
          </EditorialLink>
        </div>

        <div className="mt-10 divide-y divide-border border-b border-border">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.05}>
              <Link
                href="/experience"
                className="group grid items-center gap-4 rounded-xl py-7 transition-colors duration-200 hover:bg-surface/55 sm:px-4 md:grid-cols-12 md:gap-8"
              >
                <div className="flex flex-wrap items-center gap-2.5 md:col-span-3">
                  <Tag variant={item.tone} dot={item.status === "ongoing"}>
                    {item.statusLabel}
                  </Tag>
                  <span className="font-mono text-[11px] text-fg-subtle tabular-nums">
                    {item.periodLabel}
                  </span>
                </div>

                <div className="space-y-1 md:col-span-4">
                  <h3 className="font-editorial text-2xl leading-[1.08] text-fg transition-colors group-hover:text-cobalt-bright sm:text-3xl">
                    {item.organization}
                  </h3>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.11em] text-fg-muted">
                    {item.role}
                  </p>
                </div>

                <p className="line-clamp-2 text-sm leading-relaxed text-fg-muted md:col-span-4">
                  {item.summary}
                </p>

                <div className="hidden justify-end md:col-span-1 md:flex">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-citrus"
                  />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

