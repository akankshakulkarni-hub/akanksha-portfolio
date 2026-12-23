import type { Metadata } from "next";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { ProjectIndexList } from "@/components/projects/project-index-list";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Interactive project explorer featuring Akanksha Kulkarni's full-stack systems, agentic AI workflows, data science notebooks, and product prototypes.",
};

export default function WorkPage() {
  const repoCount = PROJECTS.filter((p) => Boolean(p.repoUrl)).length;

  return (
    <div className="relative py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[380px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <Container className="relative z-10">
        <header className="grid items-end gap-8 pb-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <ScrollReveal trigger="mount" delay={0.04} y={10}>
              <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
                <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
                <span>Interactive Project Explorer</span>
              </p>
            </ScrollReveal>
            <h1 className="text-display-hero text-fg">
              <TextReveal trigger="mount" delay={0.08}>
                Selected builds &amp;
              </TextReveal>
              <TextReveal trigger="mount" delay={0.16}>
                <em className="italic text-cobalt-bright">case studies</em>.
              </TextReveal>
            </h1>
            <ScrollReveal trigger="mount" delay={0.24}>
              <p className="max-w-[60ch] text-base leading-[1.7] text-fg-muted sm:text-lg">
                Filter across agentic AI workflows, full-stack systems, data
                science notebooks, and multilingual product prototypes — every
                description verified directly against its repository.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal
            trigger="mount"
            delay={0.28}
            className="grid grid-cols-2 gap-3 lg:col-span-4"
          >
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="font-editorial text-4xl leading-none text-fg tabular-nums">
                {PROJECTS.length}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
                Documented Projects
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="font-editorial text-4xl leading-none text-cobalt-bright tabular-nums">
                {repoCount}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-subtle">
                Public GitHub Repos
              </p>
            </div>
          </ScrollReveal>
        </header>

        <ProjectIndexList projects={PROJECTS} />
      </Container>
    </div>
  );
}
