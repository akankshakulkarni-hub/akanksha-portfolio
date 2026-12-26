import type { Metadata } from "next";
import { TextReveal } from "@/components/animations/text-reveal";
import { Container } from "@/components/layout/container";
import { ProjectArchive3D } from "@/components/projects/project-archive-3d";
import { UpwardProjectTiles } from "@/components/projects/upward-project-tiles";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects across applied AI, full-stack software, data science, and civic prototypes — with repositories and live deployments.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-obsidian py-12 text-fg sm:py-16">
      <Container>
        {/* Two-column upper section: Left intro / Right compact 3-lane mosaic */}
        <header className="mb-10 grid items-center gap-8 border-b border-border pb-10 lg:mb-12 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs font-medium text-lime">
              Projects · 01–0{PROJECTS.length}
            </p>
            <h1 className="text-display-hero text-fg">
              <TextReveal trigger="mount" delay={0.04}>
                Selected Builds &amp;{" "}
                <span className="text-coral-ink">Case Studies.</span>
              </TextReveal>
            </h1>
            <p className="max-w-[44ch] text-[15px] leading-[1.75] text-fg-muted">
              An interactive archive of applied AI workflows, full-stack
              applications, data science notebooks, and multilingual interfaces
              — each with its repository and technical notes.
            </p>
          </div>

          <div className="lg:col-span-7">
            <UpwardProjectTiles />
          </div>
        </header>

        {/* Interactive 3D bookshelf archive directly underneath */}
        <ProjectArchive3D projects={PROJECTS} />
      </Container>
    </div>
  );
}
