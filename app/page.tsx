import { ClosingCtaSection } from "@/components/sections/closing-cta-section";
import { ExperienceLedger } from "@/components/sections/experience-ledger";
import { HeroSection } from "@/components/sections/hero-section";
import { SelectedWorkPinned } from "@/components/sections/selected-work-pinned";
import { ThesisPinnedSection } from "@/components/sections/thesis-pinned-section";
import { WorkDomainsSection } from "@/components/sections/work-domains-section";
import { getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <>
      <HeroSection />
      <ThesisPinnedSection />
      <SelectedWorkPinned projects={featuredProjects} />
      <WorkDomainsSection />
      <ExperienceLedger />
      <ClosingCtaSection />
    </>
  );
}
