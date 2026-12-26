import type { Metadata } from "next";
import Image from "next/image";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { TECHNICAL_INTERESTS } from "@/data/experience";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Akanksha Kulkarni thinks about technology, product decisions, collaboration, and building useful software.",
};

export default function AboutPage() {
  return (
    <div className="bg-obsidian text-fg">
      {/* Personal introduction + noticeably larger, balanced portrait frame */}
      <section className="border-b border-border py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-6 xl:col-span-7">
              <ScrollReveal trigger="mount" delay={0.02} y={8}>
                <p className="font-mono text-xs font-medium text-lime">
                  About
                </p>
              </ScrollReveal>

              <h1 className="text-display-hero max-w-[18ch] text-fg">
                <TextReveal trigger="mount" delay={0.06}>
                  Curious about how things work — and whether they{" "}
                  <span className="text-coral-ink">actually help.</span>
                </TextReveal>
              </h1>

              <ScrollReveal trigger="mount" delay={0.18} className="space-y-4">
                <p className="max-w-[58ch] text-[16px] leading-[1.78] text-fg">
                  I&apos;m drawn to the space where engineering meets real use:
                  figuring out how a system behaves under the hood, then asking
                  if someone else can understand it, trust it, and rely on it
                  without fighting the interface.
                </p>
                <p className="max-w-[58ch] text-[15.5px] leading-[1.8] text-fg-muted">
                  Over time that pull has taken me across applied AI,
                  full-stack software, data analysis, and product thinking. I
                  prefer building something concrete over theorising for too
                  long — testing assumptions early, writing down what actually
                  worked, and staying honest about what still needs fixing.
                </p>
                <p className="max-w-[58ch] text-[15.5px] leading-[1.8] text-fg-muted">
                  When working with a team, I value clear communication,
                  thoughtful trade-offs, and people who take ideas seriously
                  without taking themselves too seriously. I like learning fast,
                  asking direct questions, and leaving codebases and decisions
                  easier to pick up than I found them.
                </p>
              </ScrollReveal>

              <ScrollReveal
                trigger="mount"
                delay={0.26}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <EditorialLink href="/projects" variant="button">
                  Explore projects
                </EditorialLink>
                <EditorialLink href="/education" variant="ghost">
                  Education &amp; activities
                </EditorialLink>
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </ScrollReveal>
            </div>

            {/* Real editorial portrait photograph */}
            <ScrollReveal
              trigger="mount"
              delay={0.14}
              className="lg:col-span-6 xl:col-span-5"
            >
              <figure className="group relative mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-[460px]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-panel)] border border-border-strong bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  <Image
                    src="/portrait.jpg"
                    alt="Akanksha Kulkarni speaking at the VIT Chennai podium in front of the How Hackers Really Hack Edition 5 stage screen"
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 460px"
                    className="object-cover object-[28%_16%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  {/* Subtle dark vignette at bottom edge for cohesive dark integration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-transparent"
                  />

                  {/* Restrained registration corner ticks matching site language */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-3.5 h-3.5 w-3.5 border-l border-t border-lime/65"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-3.5 h-3.5 w-3.5 border-r border-t border-lime/65"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-coral/70"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3.5 right-3.5 h-3.5 w-3.5 border-b border-r border-coral/70"
                  />
                </div>

                <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-1">
                  <span className="font-display text-sm font-bold text-fg">
                    {SITE_META.name}
                  </span>
                  <span className="font-mono text-[11px] text-fg-subtle">
                    {SITE_META.locationNote}
                  </span>
                </figcaption>
              </figure>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Interests */}
      <section className="border-b border-border bg-surface-alt py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-3 lg:col-span-4">
              <p className="font-mono text-xs font-medium text-teal">
                What pulls me in
              </p>
              <h2 className="text-display-section text-fg">
                Areas I keep returning to.
              </h2>
            </div>

            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {TECHNICAL_INTERESTS.map((interest, idx) => (
                <ScrollReveal
                  key={interest.index}
                  delay={idx * 0.05}
                  className="space-y-2.5 border-t border-border-strong pt-5"
                >
                  <span className="font-mono text-xs text-coral-ink tabular-nums">
                    {interest.index}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-fg sm:text-xl">
                    {interest.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.72] text-fg-muted">
                    {interest.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Pointer to Education & Experience */}
      <section className="bg-obsidian py-12">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-fg-muted">
            Academic history, campus leadership, and internships live on their
            own pages.
          </p>
          <div className="flex flex-wrap gap-3">
            <EditorialLink href="/education" variant="ghost">
              Education
            </EditorialLink>
            <EditorialLink href="/experience" variant="ghost">
              Experience
            </EditorialLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
