import { ClosingCtaSection } from "@/components/sections/closing-cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HomeApproach } from "@/components/sections/home-approach";
import { HomeWorkIndex } from "@/components/sections/home-work-index";
import { PROJECTS } from "@/data/projects";

/**
 * Curated homepage Selected Work: EXACTLY 3 strongest, distinct projects:
 * 1. FolioAI (full-stack architecture + BCNF PostgreSQL + simulated Socket.io)
 * 2. RelayDesk (multi-agent LangGraph + FAISS RAG + HITL + verified assets)
 * 3. RuralSafe Bhasha Bridge (multilingual civic UX + NumericGuard + Supabase)
 */
const HOMEPAGE_SLUGS = [
  "folioai",
  "relaydesk",
  "ruralsafe-bhasha-bridge",
] as const;

export default function HomePage() {
  const selectedProjects = HOMEPAGE_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  return (
    <>
      <HeroSection />
      <HomeWorkIndex projects={selectedProjects} />
      <HomeApproach />
      <ClosingCtaSection />
    </>
  );
}
