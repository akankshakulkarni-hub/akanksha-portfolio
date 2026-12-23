import type { Metadata } from "next";
import { EducationTimeline } from "@/components/about/education-timeline";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { OrbitTriadGlyph } from "@/components/visuals/brand-glyphs";
import { TECHNICAL_INTERESTS } from "@/data/experience";
import { PRINCIPLES, SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Akanksha Kulkarni — VIT Chennai CSE student building at the intersection of AI, software, and business.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Opening Hero + Replaceable Portrait Slot */}
      <section className="relative overflow-x-clip bg-bg py-14 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="dot-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_75%_30%,black_10%,transparent_70%)]"
        />

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-7 lg:col-span-7">
              <ScrollReveal trigger="mount" delay={0.04} y={10}>
                <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
                  <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
                  <span>About · Akanksha Kulkarni</span>
                </p>
              </ScrollReveal>

              <h1 className="text-display-hero text-fg">
                <TextReveal trigger="mount" delay={0.08}>
                  Curious about systems,
                </TextReveal>
                <TextReveal trigger="mount" delay={0.16}>
                  grounded in{" "}
                  <em className="italic text-cobalt-bright">people</em> &amp;{" "}
                  <em className="italic text-coral">product</em>.
                </TextReveal>
              </h1>

              <ScrollReveal trigger="mount" delay={0.26} className="space-y-4">
                <p className="max-w-[58ch] text-base leading-[1.8] text-fg-muted sm:text-lg">
                  I am a product-minded technologist studying Computer Science
                  and Engineering at Vellore Institute of Technology, Chennai
                  (2024–2028) — building at the intersection of AI, software,
                  and business.
                </p>
                <p className="max-w-[58ch] text-base leading-[1.8] text-fg-muted">
                  My interests extend beyond writing code. I enjoy understanding
                  how technology solves practical problems, how products earn
                  user trust, and how technical decisions connect to broader
                  business and team outcomes.
                </p>
              </ScrollReveal>

              <ScrollReveal
                trigger="mount"
                delay={0.34}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <EditorialLink href="/work" variant="button">
                  Explore My Work
                </EditorialLink>
                <EditorialLink href="/experience" variant="ghost">
                  Experience &amp; Training
                </EditorialLink>
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </ScrollReveal>
            </div>

            {/* Curated replaceable portrait slot — zero AI face or stock image */}
            <ScrollReveal trigger="mount" delay={0.22} className="lg:col-span-5">
              <div className="relative mx-auto max-w-[400px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border border-cobalt/35 bg-cobalt/10"
                />
                <figure className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl border border-border-strong bg-midnight p-6 text-paper">
                  <div
                    aria-hidden="true"
                    className="dot-grid-light pointer-events-none absolute inset-0 opacity-35"
                  />

                  <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-paper/60">
                    <span>Portrait · Replaceable</span>
                    <span className="text-citrus">{SITE_META.monogram}</span>
                  </div>

                  {/* Architectural monogram emblem awaiting public/portrait.jpg */}
                  <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-4">
                    <div className="h-52 w-52 text-paper">
                      <OrbitTriadGlyph />
                    </div>
                    <p className="max-w-[26ch] text-center font-mono text-[10px] uppercase tracking-[0.12em] text-paper/55">
                      Add your photo at{" "}
                      <code className="text-citrus">public/portrait.jpg</code>
                    </p>
                  </div>

                  <figcaption className="relative z-10 flex items-end justify-between border-t border-paper/15 pt-4">
                    <div>
                      <p className="font-editorial text-2xl leading-none text-paper">
                        {SITE_META.name}
                      </p>
                      <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-paper/55">
                        VIT Chennai · Pune
                      </p>
                    </div>
                    <span className="rounded-full bg-citrus/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-citrus">
                      2024–2028
                    </span>
                  </figcaption>
                </figure>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Personal perspective / how I think & what I'm exploring */}
      <section className="border-t border-border bg-surface-alt py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="text-mono-label text-cobalt-bright">
                Perspective
              </p>
              <h2 className="text-display-section text-fg">
                How I think about <em className="italic text-coral">building</em>.
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
              {TECHNICAL_INTERESTS.map((interest, idx) => (
                <ScrollReveal
                  key={interest.index}
                  delay={idx * 0.06}
                  className="space-y-3 border-t border-border-strong pt-5"
                >
                  <span className="font-mono text-xs text-cobalt-bright tabular-nums">
                    {interest.index}
                  </span>
                  <h3 className="font-editorial text-2xl text-fg sm:text-3xl">
                    {interest.title}
                  </h3>
                  <p className="text-sm leading-[1.7] text-fg-muted">
                    {interest.description}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Education Timeline */}
      <section className="bg-bg py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="text-mono-label text-citrus">Education</p>
              <h2 className="text-display-section text-fg">
                Academic <em className="italic text-cobalt-bright">foundation</em>.
              </h2>
              <p className="max-w-[34ch] text-sm leading-relaxed text-fg-muted">
                From Pune to VIT Chennai — building core computer science
                foundations alongside applied AI, software projects, and student
                leadership.
              </p>
            </div>

            <div className="lg:col-span-8">
              <EducationTimeline />
            </div>
          </div>
        </Container>
      </section>

      {/* Operating Principles closer */}
      <section className="border-t border-border bg-surface-alt py-20">
        <Container>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-mono-label text-fg-subtle">Principles</p>
              <h2 className="text-display-section mt-2 text-fg">
                What guides the work.
              </h2>
            </div>
            <EditorialLink href="/contact" variant="button">
              Say hello
            </EditorialLink>
          </div>

          <div className="grid border-l border-t border-border md:grid-cols-2">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="space-y-3 border-b border-r border-border bg-bg/40 p-7 sm:p-9"
              >
                <span className="font-mono text-xs text-coral tabular-nums">
                  {principle.index}
                </span>
                <h3 className="font-editorial text-2xl text-fg sm:text-3xl">
                  {principle.title}
                </h3>
                <p className="text-sm leading-[1.7] text-fg-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
