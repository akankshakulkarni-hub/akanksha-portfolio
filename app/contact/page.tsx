import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/ui/contact-form";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SignalBridgeGraphic } from "@/components/visuals/brand-glyphs";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Akanksha Kulkarni via email, GitHub, or LinkedIn.",
};

export default function ContactPage() {
  return (
    <div className="relative overflow-x-clip py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <Container className="relative z-10">
        <header className="grid items-end gap-8 border-b border-border pb-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <ScrollReveal trigger="mount" delay={0.04} y={10}>
              <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
                <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
                <span>Contact</span>
              </p>
            </ScrollReveal>
            <h1 className="text-display-hero max-w-[15ch] text-fg">
              <TextReveal trigger="mount" delay={0.08}>
                Let&apos;s start a
              </TextReveal>
              <TextReveal trigger="mount" delay={0.16}>
                <em className="italic text-cobalt-bright">conversation</em>.
              </TextReveal>
            </h1>
            <ScrollReveal trigger="mount" delay={0.24}>
              <p className="max-w-[56ch] text-base leading-[1.75] text-fg-muted sm:text-lg">
                {SITE_META.availability}. Reach out directly by email, connect
                on GitHub or LinkedIn, or prepare a structured note using the
                form below.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal trigger="mount" delay={0.28} className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-surface/60 p-5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg-subtle">
                Open Signal
              </p>
              <SignalBridgeGraphic className="my-2 text-fg" />
              <div className="flex justify-between font-mono text-[9.5px] uppercase tracking-[0.1em] text-fg-subtle">
                <span>Ideas</span>
                <span className="text-citrus">Dialogue</span>
                <span>Builds</span>
              </div>
            </div>
          </ScrollReveal>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="space-y-6 lg:col-span-5">
            <a
              href={`mailto:${SITE_META.email}`}
              className="group block rounded-3xl border border-border-strong bg-cobalt p-7 text-paper transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-citrus">
                  Direct Email
                </span>
                <Mail className="h-4 w-4 text-paper/80" aria-hidden="true" />
              </div>
              <p className="mt-4 break-all font-editorial text-2xl leading-tight sm:text-3xl">
                {SITE_META.email}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/85">
                <span>Open email client</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>

            <div className="grid gap-3">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-5 py-4 transition-colors hover:border-cobalt hover:bg-cobalt-soft"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium text-fg">
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-fg-muted group-hover:text-fg">
                  akankshakulkarni-hub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-5 py-4 transition-colors hover:border-cobalt hover:bg-cobalt-soft"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium text-fg">
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-fg-muted group-hover:text-fg">
                  akanksha-kulkarni
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="space-y-2 rounded-2xl border border-border bg-surface/50 p-5">
              <p className="text-mono-label text-coral">Form Disclosure</p>
              <p className="text-xs leading-relaxed text-fg-muted">
                No backend or third-party email service is attached. Submitting
                validates your message and opens a ready-to-send `mailto:` draft
                addressed to {SITE_META.email}.
              </p>
            </div>
          </aside>

          <div className="rounded-3xl border border-border bg-surface/45 p-6 sm:p-9 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </Container>
    </div>
  );
}
