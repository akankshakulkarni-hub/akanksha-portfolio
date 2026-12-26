export type Discipline =
  | "AI & Agents"
  | "Full-Stack"
  | "Frontend"
  | "Data Science & ML"
  | "Product & Community";

export type AccentTone = "vermilion" | "bottle" | "ink";

export type ProjectStatus = "completed" | "ongoing" | "prototype" | "academic";

export interface NavItem {
  label: string;
  href: string;
  index: string;
  hasMenu?: boolean;
}

export interface SocialLink {
  label: "Email" | "GitHub" | "LinkedIn";
  href: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface SiteMeta {
  name: string;
  monogram: string;
  role: string;
  positioning: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  locationNote: string;
  availability: string;
  nav: NavItem[];
  socials: SocialLink[];
}

export interface ThesisPillar {
  id: "ai" | "software" | "business";
  index: string;
  title: string;
  shortLabel: string;
  tone: AccentTone;
  headline: string;
  description: string;
  linkedProjectSlug: string;
  linkedProjectLabel: string;
}

export interface WorkDomain {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tone: AccentTone;
  tagline: string;
  description: string;
  highlights: string[];
  connectedProjects: {
    label: string;
    href: string;
    note: string;
  }[];
  connectedExperience?: string;
}

export interface Principle {
  index: string;
  title: string;
  description: string;
}

export interface CapabilityGroup {
  index: string;
  domain: string;
  summary: string;
  items: string[];
}

export interface CaseStudySection {
  id: string;
  index: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TechnicalDeepDive {
  title: string;
  subtitle: string;
  details: string[];
}

export interface ProjectMediaAsset {
  src: string;
  alt: string;
  caption: string;
  kind: "diagram" | "output";
  width: number;
  height: number;
  themeSurface: "light" | "dark";
}

export type ProjectMotif =
  | "portfolio"
  | "agents"
  | "bhasha"
  | "sentiment"
  | "unishare"
  | "datascience"
  | "college";

export interface ProjectPlateMeta {
  code: string;
  motif: ProjectMotif;
  tone: AccentTone;
  subtitle: string;
  annotations: string[];
}

export interface Project {
  slug: string;
  index: string;
  /** Portfolio-facing product name (e.g. FolioAI, RelayDesk) */
  title: string;
  /** Optional subtitle clarifying the underlying project */
  subtitle?: string;
  shortTitle: string;
  /** Canonical one-sentence project description used on every surface. */
  tagline: string;
  disciplines: Discipline[];
  categoryLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  timelineLabel: string;
  roleLabel: string;
  contextLabel: string;
  featured: boolean;
  repoUrl?: string;
  repositoryPlaceholder?: string;
  liveUrl?: string;
  stack: string[];
  highlights: string[];
  plate: ProjectPlateMeta;
  outcomeNote?: string;
  disclosureLabel?: string;
  disclosureTone?: "verified" | "experimental" | "neutral" | "placeholder";
  media?: ProjectMediaAsset[];
  deepDives?: TechnicalDeepDive[];
  sections: CaseStudySection[];
}

export type ExperienceCategory = "Internship" | "Leadership";

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  status: "details-pending" | "verified";
  periodLabel: string;
  credentialId?: string;
  credentialUrl?: string;
  note: string;
}

export interface ExpandableWorkItem {
  id: string;
  title: string;
  tag: string;
  objective: string;
  approach: string;
  tools: string[];
  result?: string;
  link?: { label: string; href: string; external?: boolean };
  note?: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  organizationNote?: {
    before: string;
    emphasis: string;
    after: string;
  };
  category: ExperienceCategory;
  periodLabel: string;
  status: "ongoing" | "completed";
  statusLabel: string;
  tone: AccentTone;
  summary: string;
  metrics?: { label: string; value: string; note: string }[];
  detailsNote?: string;
  assignments?: ExpandableWorkItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  credential: string;
  board?: string;
  description?: string;
  period: string;
  scoreLabel?: string;
  note?: string;
}

export interface InterestItem {
  index: string;
  title: string;
  description: string;
}
