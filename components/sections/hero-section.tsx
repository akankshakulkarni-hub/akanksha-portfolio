"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { HeroSystemWidget } from "@/components/sections/hero-system-widget";
import { EditorialLink } from "@/components/ui/editorial-link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SITE_META } from "@/data/site";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-bg"
    >
      {/* Subtle architectural dot field */}
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_68%_36%,black_12%,transparent_72%)]"
      />

      <Container className="relative z-10 flex min-h-[calc(100svh-74px)] flex-col justify-between py-10 sm:py-14 lg:py-16">
        {/* Main asymmetrical split */}
        <div className="my-auto grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <motion.div
            style={{ y: textY }}
            className="space-y-7 lg:col-span-7"
          >
            <ScrollReveal trigger="mount" delay={0.04} y={10}>
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-border-strong bg-surface/70 px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg">
                  {SITE_META.name}
                </span>
                <span className="h-3 w-px bg-border-strong" aria-hidden="true" />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-subtle">
                  {SITE_META.locationNote}
                </span>
              </div>
            </ScrollReveal>

            <h1 id="hero-heading" className="text-display-hero text-fg">
              <TextReveal trigger="mount" delay={0.08}>
                Product-minded
              </TextReveal>
              <TextReveal trigger="mount" delay={0.15}>
                technologist building at
              </TextReveal>
              <TextReveal trigger="mount" delay={0.22}>
                the intersection of{" "}
                <em className="italic text-cobalt-bright">AI,</em>
              </TextReveal>
              <TextReveal trigger="mount" delay={0.29}>
                <em className="italic text-fg">software</em> and{" "}
                <em className="italic text-coral">business.</em>
              </TextReveal>
            </h1>

            <ScrollReveal trigger="mount" delay={0.38}>
              <p className="max-w-[54ch] text-base leading-[1.7] text-fg-muted sm:text-[1.08rem]">
                {SITE_META.heroSubheadline}
              </p>
            </ScrollReveal>

            <ScrollReveal
              trigger="mount"
              delay={0.46}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <EditorialLink href="/work" variant="button">
                Explore Work
              </EditorialLink>
              <EditorialLink href="/about" variant="ghost" icon="none">
                My Background
              </EditorialLink>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Akanksha Kulkarni on GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:bg-cobalt-soft hover:text-fg"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Akanksha Kulkarni on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg-muted transition-colors hover:border-cobalt hover:bg-cobalt-soft hover:text-fg"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </ScrollReveal>
          </motion.div>

          {/* Interactive focal system visual */}
          <ScrollReveal
            trigger="mount"
            delay={0.24}
            y={20}
            className="lg:col-span-5"
          >
            <HeroSystemWidget />
          </ScrollReveal>
        </div>

        {/* Bottom quick-fact ribbon */}
        <ScrollReveal
          trigger="mount"
          delay={0.55}
          y={10}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-subtle">
            <span>
              <strong className="font-medium text-fg">FolioAI</strong> · Full-Stack
            </span>
            <span className="hidden text-border-strong sm:inline" aria-hidden="true">
              /
            </span>
            <span>
              <strong className="font-medium text-fg">RelayDesk</strong> · Agentic AI
            </span>
            <span className="hidden text-border-strong sm:inline" aria-hidden="true">
              /
            </span>
            <span>
              <strong className="font-medium text-fg">Celebal</strong> · DS Intern
            </span>
          </div>

          <a
            href="#thesis"
            className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.13em] text-fg-muted transition-colors hover:text-cobalt-bright"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5"
            />
          </a>
        </ScrollReveal>
      </Container>
    </section>
  );
}
