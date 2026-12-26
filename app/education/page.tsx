import type { Metadata } from "next";
import { EducationTimeline } from "@/components/about/education-timeline";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";
import { EXPERIENCE_ITEMS } from "@/data/experience";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic history at VIT Chennai, City Pride School Pune, and Podar International School Pune, plus college leadership at Microsoft Innovations Club.",
};

export default function EducationPage() {
  const mic = EXPERIENCE_ITEMS.find(
    (item) => item.id === "microsoft-innovations-club"
  );

  return (
    <div className="bg-obsidian text-fg">
      <section className="border-b border-border py-14 sm:py-20">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <header className="space-y-4 lg:col-span-4">
              <p className="font-mono text-xs font-medium text-lime">
                Education
              </p>
              <h1 className="text-display-hero text-fg">
                <TextReveal trigger="mount" delay={0.04}>
                  Academic <span className="text-coral-ink">foundation.</span>
                </TextReveal>
              </h1>
              <p className="max-w-[34ch] text-[15px] leading-[1.72] text-fg-muted">
                Formal computer science training in Chennai, following school
                in Pune.
              </p>
            </header>

            <div className="lg:col-span-8">
              <EducationTimeline />
            </div>
          </div>
        </Container>
      </section>

      {/* Distinct College Activities / Leadership subsection */}
      {mic && (
        <section
          aria-labelledby="college-activities-heading"
          className="border-b border-border bg-surface-alt py-16 sm:py-20"
        >
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-3 lg:col-span-4">
                <p className="font-mono text-xs font-medium text-teal">
                  College activities
                </p>
                <h2
                  id="college-activities-heading"
                  className="text-display-section text-fg"
                >
                  Leadership &amp; campus involvement.
                </h2>
              </div>

              <ScrollReveal className="lg:col-span-8">
                <article className="rounded-[var(--radius-card)] border border-border-strong bg-surface p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-fg">
                        {mic.organization}
                      </h3>
                      <p className="font-mono text-xs text-fg-muted">
                        {mic.role}
                      </p>
                    </div>
                    <span className="rounded-[4px] border border-teal/35 bg-teal-soft px-2.5 py-1 font-mono text-[11px] font-medium text-teal">
                      {mic.periodLabel}
                    </span>
                  </div>

                  <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.75] text-fg-muted">
                    {mic.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Events Head", "Board Member", "Core Cabinet"].map(
                      (role) => (
                        <span
                          key={role}
                          className="rounded-[4px] border border-border bg-obsidian px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                        >
                          {role}
                        </span>
                      )
                    )}
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </Container>
        </section>
      )}

      <section className="bg-obsidian py-12">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-fg-muted">
            See internships and technical builds next.
          </p>
          <div className="flex flex-wrap gap-3">
            <EditorialLink href="/projects" variant="button">
              Explore projects
            </EditorialLink>
            <EditorialLink href="/experience" variant="ghost">
              Experience timeline
            </EditorialLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
