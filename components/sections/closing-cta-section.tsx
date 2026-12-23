"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SITE_META } from "@/data/site";

export function ClosingCtaSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden bg-cobalt text-paper"
    >
      <div
        aria-hidden="true"
        className="dot-grid-light pointer-events-none absolute inset-0 opacity-30"
      />

      <Container className="relative z-10 py-20 sm:py-28 lg:py-32">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-paper/15 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-citrus">
              <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
              05 / Let&apos;s Connect
            </span>

            <h2
              id="closing-cta-heading"
              className="text-display-hero max-w-[16ch] text-paper"
            >
              <TextReveal>Let&apos;s build something</TextReveal>
              <TextReveal delay={0.08}>
                worth <em className="italic text-citrus">shipping</em>.
              </TextReveal>
            </h2>

            <ScrollReveal delay={0.18}>
              <p className="max-w-[54ch] text-base leading-[1.7] text-paper/85 sm:text-lg">
                {SITE_META.availability}. Reach out directly for AI, software,
                product conversations, or student community initiatives.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal
            delay={0.24}
            className="flex flex-col gap-3 lg:col-span-4 lg:items-end"
          >
            <Link
              href="/contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-citrus px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-midnight transition-transform hover:scale-[1.02] sm:w-auto"
            >
              <span>Start a conversation</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-paper/35 bg-paper/10 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.13em] text-paper transition-colors hover:bg-paper/20 sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-citrus" aria-hidden="true" />
                  <span>{SITE_META.email} copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={`mailto:${SITE_META.email}`}
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:border-citrus hover:bg-citrus hover:text-midnight"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:border-citrus hover:bg-citrus hover:text-midnight"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:border-citrus hover:bg-citrus hover:text-midnight"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
