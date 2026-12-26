"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { ContactSignalField } from "@/components/contact/contact-signal-field";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SITE_META } from "@/data/site";
import { copyToClipboard } from "@/lib/clipboard";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "@/lib/motion";

export function ClosingCtaSection() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(SITE_META.email);
    setCopyState(ok ? "copied" : "failed");
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 2400);
  };

  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="relative overflow-hidden border-b border-border bg-ink text-ivory"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-lines opacity-50" />
        <div className="absolute -bottom-[35%] -left-[8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,92,53,0.16),transparent_62%)]" />
        <div className="absolute -right-[6%] -top-[30%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(215,227,106,0.08),transparent_62%)]" />
      </div>

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="space-y-7 lg:col-span-7"
          >
            <div className="space-y-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-coral">
                Contact
              </p>
              <h2
                id="closing-cta-heading"
                className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold leading-[1.14] tracking-[-0.025em] text-ivory"
              >
                Open to thoughtful <span className="text-coral">conversations.</span>
              </h2>
              <p className="max-w-[52ch] text-[15.5px] leading-[1.75] text-ivory/72">
                Whether you&apos;re hiring for an internship, collaborating on a
                technical project, or comparing notes on product and AI, email
                is the best way to reach me.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] bg-coral px-5 py-3 font-mono text-[13px] font-medium leading-none text-ink transition-colors hover:bg-lime"
              >
                <span>Start a conversation</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <button
                type="button"
                onClick={handleCopy}
                aria-live="polite"
                title={SITE_META.email}
                className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-ivory/25 px-5 py-3 font-mono text-[13px] font-medium leading-none text-ivory transition-colors hover:border-lime hover:text-lime"
              >
                {copyState === "copied" ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {copyState === "failed" ? "Copy failed" : "Copy email"}
                    </span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${SITE_META.email}`}
                  aria-label="Send email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-ivory/20 text-ivory/75 transition-colors hover:border-coral hover:text-coral"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-ivory/20 text-ivory/75 transition-colors hover:border-lime hover:text-lime"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-ivory/20 text-ivory/75 transition-colors hover:border-brass hover:text-brass"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </div>

            <p className="font-mono text-xs text-ivory/60">
              No forms, no funnels —{" "}
              <a
                href={`mailto:${SITE_META.email}`}
                className="text-ivory/70 underline decoration-ivory/25 underline-offset-4 transition-colors hover:text-coral"
              >
                {SITE_META.email}
              </a>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.85, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-[var(--radius-panel)] border border-ivory/12 bg-[#07090d]/90 p-2 sm:max-w-[420px] lg:max-w-[460px]">
              {/* Subtle precision corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-coral/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-coral/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-coral/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-coral/55"
              />

              <div className="aspect-square w-full">
                <ContactSignalField className="h-full w-full" />
              </div>

              <p className="border-t border-ivory/10 px-3 py-2.5 text-center font-mono text-[10.5px] tracking-[0.12em] text-ivory/50">
                Move pointer · click to send a signal
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
