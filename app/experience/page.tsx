import type { Metadata } from "next";
import { EducationTimeline } from "@/components/about/education-timeline";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Interactive timeline of Akanksha Kulkarni's Data Science internship at Celebal Technologies, leadership at Microsoft Innovations Club, Agentic AI training at Adriot Technologies, and education.",
};

export default function ExperiencePage() {
  return (
    <div className="py-14 sm:py-20 lg:py-24">
      <Container>
        <header className="space-y-6 pb-12">
          <ScrollReveal trigger="mount" delay={0.04} y={10}>
            <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
              <span className="h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
              <span>Interactive Timeline</span>
            </p>
          </ScrollReveal>
          <h1 className="text-display-hero max-w-[16ch] text-fg">
            <TextReveal trigger="mount" delay={0.08}>
              Experience, leadership
            </TextReveal>
            <TextReveal trigger="mount" delay={0.16}>
              &amp; <em className="italic text-coral">training</em>.
            </TextReveal>
          </h1>
          <ScrollReveal trigger="mount" delay={0.24}>
            <p className="max-w-[62ch] text-base leading-[1.75] text-fg-muted sm:text-lg">
              Internships, student leadership, and structured training programs
              are clearly distinguished below. Expand any assignment or
              initiative card to explore objectives, approach, and verified
              notes.
            </p>
          </ScrollReveal>
        </header>

        <ExperienceTimeline />

        {/* Education Timeline */}
        <section className="mt-24 border-t border-border pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <p className="text-mono-label text-citrus">Education</p>
              <h2 className="text-display-section text-fg">
                Academic <em className="italic text-cobalt-bright">path</em>.
              </h2>
              <p className="text-sm leading-relaxed text-fg-muted">
                Vellore Institute of Technology, Chennai &amp; Pune.
              </p>
              <div className="pt-2">
                <EditorialLink href="/about" variant="ghost">
                  Read About Story
                </EditorialLink>
              </div>
            </div>
            <div className="lg:col-span-8">
              <EducationTimeline />
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
