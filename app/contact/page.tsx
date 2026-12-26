import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { ContactSignalField } from "@/components/contact/contact-signal-field";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { CONTACT_REASONS, SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email Akanksha Kulkarni about internships, AI and software work, product conversations, or a problem that doesn't fit a category yet.",
};

const NOTE_TIPS = [
  "The gist — what you're building, or the role in mind",
  "Where it stands — what works, what's stuck, what comes next",
  "Any link, deadline or constraint worth knowing",
];

const SUBJECT_HREF = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
  "Hello Akanksha"
)}`;

export default function ContactPage() {
  return (
    <div className="relative overflow-x-clip bg-bg">
      {/* Opening */}
      <section
        aria-labelledby="contact-heading"
        className="relative border-b border-border"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-x-0 top-0 h-[360px] bg-grid-lines opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        </div>

        <Container className="relative z-10 pb-10 pt-14 sm:pb-12 sm:pt-18 lg:pt-20">
          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-7">
              <ScrollReveal trigger="mount" delay={0.04} y={8}>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-coral">
                  Contact
                </p>
              </ScrollReveal>

              <h1
                id="contact-heading"
                className="text-display-hero text-fg"
              >
                <TextReveal trigger="mount" delay={0.06}>
                  Say <span className="text-coral">hello.</span>
                </TextReveal>
              </h1>

              <ScrollReveal
                trigger="mount"
                delay={0.2}
                className="space-y-3"
              >
                <p className="max-w-[56ch] text-[16px] leading-[1.72] text-fg sm:text-[17px]">
                  If you&apos;ve got a thoughtful project, an interesting role,
                  a rough idea, or just a question about something I built, feel
                  free to write. I&apos;m always glad to trade notes — especially
                  when the problem doesn&apos;t have an obvious answer yet.
                </p>
                <p className="max-w-[52ch] text-[14.5px] leading-[1.75] text-fg-muted">
                  Email reaches me directly, and I usually reply within a couple
                  of days.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal
              trigger="mount"
              delay={0.32}
              className="lg:col-span-5"
            >
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border-strong pt-5 sm:grid-cols-3 lg:grid-cols-2">
                <div className="space-y-1.5">
                  <dt className="text-mono-label text-fg-subtle">Signal</dt>
                  <dd className="flex items-start gap-2 text-sm leading-snug text-fg">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                    />
                    <span>
                      Open to internships, collaborations and interesting
                      problems
                    </span>
                  </dd>
                </div>
                <div className="space-y-1.5">
                  <dt className="text-mono-label text-fg-subtle">Based</dt>
                  <dd className="text-sm leading-snug text-fg">
                    {SITE_META.locationNote}
                    <span className="mt-1 block font-mono text-[11px] text-fg-subtle">
                      IST · UTC+5:30
                    </span>
                  </dd>
                </div>
              </dl>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Signal stage — globe + direct email in one dark instrument panel */}
      <section aria-labelledby="direct-email-heading" className="relative">
        <Container className="relative z-10 py-12 sm:py-16">
          <ScrollReveal trigger="mount" delay={0.1}>
            <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-border-strong bg-ink">
              {/* Atmosphere inside the panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute inset-0 bg-grid-lines opacity-45" />
                <div className="absolute inset-0 bg-grain opacity-25" />
                <div className="absolute -left-[14%] -top-[22%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,92,53,0.13),transparent_64%)]" />
                <div className="absolute -bottom-[24%] right-[-8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(215,227,106,0.08),transparent_64%)]" />
              </div>

              <div className="relative grid lg:grid-cols-12">
                {/* Left — direct email + alternate channels */}
                <div className="relative z-10 flex flex-col justify-between gap-10 p-6 sm:p-10 lg:col-span-6 lg:p-12">
                  <div className="space-y-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-coral">
                        Direct line
                      </p>
                      <p className="font-mono text-[11px] text-ivory/55">
                        Direct email
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h2
                        id="direct-email-heading"
                        className="font-display text-[clamp(1.65rem,2.5vw,2.2rem)] font-bold leading-[1.16] tracking-[-0.022em] text-ivory"
                      >
                        Write directly.
                      </h2>
                      <p className="max-w-[44ch] text-[14.5px] leading-[1.75] text-ivory/70">
                        Copy the address or open your mail app directly. There
                        is no contact form or third-party inbox handler on this
                        site.
                      </p>
                    </div>

                    <div className="space-y-4 border-t border-ivory/12 pt-6">
                      <a
                        href={`mailto:${SITE_META.email}`}
                        className="group inline-flex items-baseline gap-2 font-display text-[clamp(1.05rem,4.6vw,2rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ivory transition-colors hover:text-coral focus-visible:text-coral"
                      >
                        <span className="break-words [overflow-wrap:anywhere]">
                          {SITE_META.email}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>

                      <div className="flex flex-wrap items-center gap-3">
                        <CopyEmailButton email={SITE_META.email} />
                        <a
                          href={SUBJECT_HREF}
                          className="inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-ivory/25 px-4 py-2.5 font-mono text-[13px] font-medium leading-none text-ivory transition-colors hover:border-lime hover:text-lime"
                        >
                          <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                          <span>Open email app</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Alternate channels */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/12 pt-5">
                    <p className="font-mono text-[11px] text-ivory/60">
                      Elsewhere on the internet
                    </p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      <a
                        href={SITE_META.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-ivory/80 transition-colors hover:text-lime"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                      <a
                        href={SITE_META.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-ivory/80 transition-colors hover:text-lime"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                        <span>LinkedIn</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right — cinematic spatial orbital relay horizon */}
                <div className="relative border-t border-ivory/12 lg:col-span-6 lg:border-l lg:border-t-0">
                  <div className="relative flex h-full min-h-[340px] items-center justify-center overflow-hidden p-3 sm:min-h-[450px] sm:p-6 lg:min-h-[580px] lg:p-6">
                    <div className="relative aspect-square w-full max-w-[540px]">
                      {/* Registration corners around the instrument */}
                      <span
                        aria-hidden="true"
                        className="absolute left-3 top-3 h-4 w-4 border-l border-t border-coral/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 h-4 w-4 border-r border-t border-coral/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-coral/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-coral/50"
                      />

                      <ContactSignalField className="h-full w-full" />

                      <p className="pointer-events-none absolute left-7 top-7 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/55 sm:block">
                        Relay 01 — Open channel
                      </p>
                      <p className="pointer-events-none absolute bottom-7 right-7 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ivory/55 sm:block">
                        3 orbital paths · live pulse
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instrument footer rail */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/12 px-6 py-4 sm:px-10 lg:px-12">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] leading-relaxed text-ivory/60">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-lime"
                  />
                  Move pointer to shift perspective · click or press Enter to
                  send a signal pulse
                </p>
                <p className="font-mono text-[11px] text-ivory/55">
                  Chennai · Pune
                </p>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Good reasons to reach out */}
      <section
        aria-labelledby="reasons-heading"
        className="border-t border-border bg-surface-alt py-20 sm:py-24"
      >
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div className="space-y-4">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-coral">
                Open channels
              </p>
              <h2
                id="reasons-heading"
                className="text-display-section max-w-[18ch] text-fg"
              >
                Good reasons to reach out.
              </h2>
            </div>
            <div className="max-w-[42ch] space-y-4 md:text-right">
              <p className="text-[15px] leading-[1.75] text-fg-muted">
                No rigid brief required. A sentence about the problem and where
                you&apos;re stuck is plenty to start.
              </p>
              <ul className="space-y-1.5 md:ms-auto md:max-w-[36ch] md:text-left">
                {NOTE_TIPS.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-2.5 text-sm leading-relaxed text-fg-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
            {CONTACT_REASONS.map((reason, index) => (
              <li key={reason.index} className="list-none">
                <ScrollReveal
                  delay={index * 0.04}
                  className="group relative h-full border-b border-r border-border bg-bg/40 p-6 transition-colors duration-300 hover:bg-surface sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-coral transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs text-coral tabular-nums">
                      {reason.index}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-fg-subtle opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-coral group-hover:opacity-100"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-fg sm:text-2xl">
                    {reason.label}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.7] text-fg-muted">
                    {reason.note}
                  </p>
                </ScrollReveal>
              </li>
            ))}
          </ul>

          {/* Exit line */}
          <div className="mt-12 flex flex-col justify-between gap-5 border-t border-border-strong pt-7 sm:flex-row sm:items-center">
            <p className="max-w-[48ch] text-[17px] leading-[1.6] text-fg">
              Debating whether to write? This is the sign —{" "}
              <span className="text-coral">send the half-formed version.</span>
            </p>
            <a
              href={SUBJECT_HREF}
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-[var(--radius-control)] border border-border-strong px-5 py-3 font-mono text-[13px] font-medium leading-none text-fg transition-colors hover:border-coral hover:bg-coral hover:text-ink"
            >
              <span>Start the note</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
}
