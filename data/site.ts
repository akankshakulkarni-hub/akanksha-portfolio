import type {
  Principle,
  SiteMeta,
  ThesisPillar,
  WorkDomain,
} from "@/types/portfolio";

/**
 * Editable content placeholders kept in one place so missing media and
 * unverified links are never mistaken for real assets.
 */
export const SITE_PLACEHOLDERS = {
  portrait: "[ADD PORTRAIT IMAGE]",
  projectScreenshot: "[ADD PROJECT SCREENSHOT]",
  projectDemoUrl: "[ADD PROJECT DEMO URL]",
  smartCollegeAssistantRepository:
"[ADD SMART COLLEGE ASSISTANT REPOSITORY]",
} as const;

export const CONTACT_REASONS = [
  {
    index: "01",
    label: "Internships",
    note: "Data, AI/ML or software teams where I can learn fast and contribute properly.",
  },
  {
    index: "02",
    label: "AI & software builds",
    note: "Agentic workflows, full-stack tools, or an experiment worth testing carefully.",
  },
  {
    index: "03",
    label: "Product & tech",
    note: "Early ideas that need engineering and product thinking in the same room.",
  },
  {
    index: "04",
    label: "Research & experiments",
    note: "Questions worth testing carefully and documenting honestly.",
  },
  {
    index: "05",
    label: "Business–tech",
    note: "Founders and teams working where technology actually meets business.",
  },
  {
    index: "06",
    label: "Something else",
    note: "A problem that doesn't fit a category. Those are usually the interesting ones.",
  },
] as const;

export const SITE_META: SiteMeta = {
  name: "Akanksha Kulkarni",
  monogram: "AK",
  role: "Product-minded technologist",
  positioning:
    "Product-minded technologist building across AI, software and business.",
  email: "akankshak2210@gmail.com",
  githubUrl: "https://github.com/akankshakulkarni-hub",
  linkedinUrl: "https://linkedin.com/in/akanksha-kulkarni-013325256",
  locationNote: "Chennai · Pune",
  availability:
    "Up for internships, AI and software collaborations, product initiatives, research experiments, and business–tech conversations.",
  nav: [
    { index: "01", label: "Work", href: "/work", hasMenu: true },
    { index: "02", label: "About", href: "/about" },
    { index: "03", label: "Experience", href: "/experience" },
    { index: "04", label: "Contact", href: "/contact" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/akankshakulkarni-hub",
      handle: "akankshakulkarni-hub",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/akanksha-kulkarni-013325256",
      handle: "akanksha-kulkarni",
    },
    {
      label: "Email",
      href: "mailto:akankshak2210@gmail.com",
      handle: "akankshak2210@gmail.com",
    },
  ],
};

export const THESIS_PILLARS: ThesisPillar[] = [
  {
    id: "ai",
    index: "01",
    title: "AI Systems",
    shortLabel: "AI",
    tone: "vermilion",
    headline: "Orchestrated intelligence, not isolated prompt demos.",
    description:
"Multi-agent routing, retrieval-augmented generation, persistent memory, and human oversight where stakes require it.",
    linkedProjectSlug: "relaydesk",
    linkedProjectLabel: "RelayDesk",
  },
  {
    id: "software",
    index: "02",
    title: "Software",
    shortLabel: "Software",
    tone: "bottle",
    headline: "Structured full-stack architecture built for real workflows.",
    description:
"Normalized databases, clear API contracts, and responsive interfaces that make complex data straightforward to use.",
    linkedProjectSlug: "folioai",
    linkedProjectLabel: "FolioAI",
  },
  {
    id: "business",
    index: "03",
    title: "Business",
    shortLabel: "Business",
    tone: "ink",
    headline: "Product clarity, trade-offs and practical outcomes.",
    description:
"Understanding who a tool serves, where complexity hurts usability, and how technical decisions create durable value.",
    linkedProjectSlug: "ruralsafe-bhasha-bridge",
    linkedProjectLabel: "RuralSafe Bhasha Bridge",
  },
];

export const WORK_DOMAINS: WorkDomain[] = [
  {
    id: "ai-agents",
    index: "01",
    title: "Artificial Intelligence & Agentic Systems",
    shortTitle: "AI & Agents",
    tone: "vermilion",
    tagline: "Multi-agent routing, retrieval, and human-safe automation.",
    description:
"Structuring LLM workflows with explicit intent classification, tool calling, memory recall, and review gates instead of brittle single prompts.",
    highlights: [
"Multi-agent support graph built with LangGraph, GPT-4o-mini, FAISS, and SQLite memory.",
"Tool-augmented college assistant delegating numerical reasoning to calculator tools.",
    ],
    connectedProjects: [
      {
        label: "RelayDesk",
        href: "/work/relaydesk",
        note: "LangGraph · RAG · HITL",
      },
      {
        label: "Smart College Assistant",
        href: "/work/smart-college-assistant",
        note: "LangChain · Tools",
      },
    ],
  },
  {
    id: "software-engineering",
    index: "02",
    title: "Software Engineering",
    shortTitle: "Software Eng.",
    tone: "bottle",
    tagline: "End-to-end web engineering with clean data models.",
    description:
"Building across React, TypeScript, Node.js, Express, Flask, and PostgreSQL with clear separation between data, API logic, and UI.",
    highlights: [
"Three-tier financial portfolio system with BCNF PostgreSQL, JWT/bcrypt auth, and simulated Socket.io updates.",
"Multilingual browser prototype and a deployed React/TypeScript community sharing SPA.",
    ],
    connectedProjects: [
      {
        label: "FolioAI",
        href: "/work/folioai",
        note: "React · Node.js · PostgreSQL",
      },
      {
        label: "UniShare",
        href: "/work/unishare",
        note: "Live Demo · TypeScript",
      },
    ],
  },
  {
    id: "data-science",
    index: "03",
    title: "Data Science & Machine Learning",
    shortTitle: "Data & ML",
    tone: "vermilion",
    tagline: "Classical ML, deep learning baselines, and explainable pipelines.",
    description:
"Experimenting with forecasting, clustering, vision models, autoencoders, and text classification while disclosing baseline scope honestly.",
    highlights: [
"Eight applied ML/DL/RAG notebooks plus the London Smart Meters optimization capstone.",
"Flask NLP triage app pairing scikit-learn sentiment scoring with deterministic routing rules.",
    ],
    connectedProjects: [
      {
        label: "Data Science Projects",
        href: "/work/data-science-projects",
        note: "Jupyter · Smart Grids",
      },
      {
        label: "InsightDesk",
        href: "/work/insightdesk",
        note: "Flask · TF-IDF · LogReg",
      },
    ],
  },
  {
    id: "product-thinking",
    index: "04",
    title: "Product Thinking & Business Context",
    shortTitle: "Product & Business",
    tone: "ink",
    tagline: "Framing technology around real constraints and usability.",
    description:
"Translating messy problems into clear interfaces, explicit safeguards, and decisions grounded in how people actually work.",
    highlights: [
"Added numeric verification across translated banking complaints in RuralSafe Bhasha Bridge.",
"Mapped sentiment predictions to concrete operational actions in InsightDesk and risk tiers in FolioAI.",
    ],
    connectedProjects: [
      {
        label: "RuralSafe Bhasha Bridge",
        href: "/work/ruralsafe-bhasha-bridge",
        note: "Accessibility & Trust",
      },
      {
        label: "FolioAI",
        href: "/work/folioai",
        note: "Financial Risk UX",
      },
    ],
  },
];

export const PRINCIPLES: Principle[] = [
  {
    index: "01",
    title: "Start from the problem, not the tool",
    description:
"Technology choices follow user constraints and real workflows. A clean, reliable system beats complexity added for its own sake.",
  },
  {
    index: "02",
    title: "Bridge engineering and product context",
    description:
"Strong technical decisions account for usability, transparency, and maintainability — not only whether code runs in a demo.",
  },
  {
    index: "03",
    title: "Keep AI systems honest and controllable",
    description:
"Agentic workflows need clear routing, grounded retrieval, memory boundaries, and human review wherever the stakes call for it.",
  },
  {
    index: "04",
    title: "Stay curious past the first answer",
    description:
"The best ideas I've contributed to got sharper when someone poked holes in them. I like teams where questions are welcome, feedback is direct, and credit is shared.",
  },
];
