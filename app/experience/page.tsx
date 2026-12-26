import type { Metadata } from "next";
import { TextReveal } from "@/components/animations/text-reveal";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";

export const metadata: Metadata = {
  title: "Experience & Internships",
  description:
    "Concise reverse-chronological timeline of internships and certifications.",
};

export default function ExperiencePage() {
  return (
    <div className="bg-obsidian text-fg">
      <section className="border-b border-border py-14 sm:py-20">
        <Container>
          <header className="mb-12 border-b border-border pb-8">
            <p className="font-mono text-xs font-medium text-lime">
              Experience / Internships
            </p>
            <h1 className="text-display-hero mt-2.5 max-w-[18ch] text-fg">
              <TextReveal trigger="mount" delay={0.04}>
                Internships &amp;{" "}
                <span className="text-coral-ink">certifications.</span>
              </TextReveal>
            </h1>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.72] text-fg-muted">
              Latest first — concise summaries of roles, timelines, and skills.
              Project deep dives live in the Projects section.
            </p>
          </header>

          <ExperienceTimeline />
        </Container>
      </section>

      <section className="bg-surface-alt py-12">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-fg-muted">
            Technical projects and repository code live in Projects.
          </p>
          <div className="flex flex-wrap gap-3">
            <EditorialLink href="/projects" variant="button">
              View projects
            </EditorialLink>
            <EditorialLink href="/education" variant="ghost">
              Education
            </EditorialLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
