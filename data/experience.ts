import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  InterestItem,
} from "@/types/portfolio";

/**
 * Verified experience, supporting leadership, separate certification record,
 * and education timeline.
 *
 * IMPORTANT: CGPA is rendered strictly ONCE across the entire site — inside the
 * VIT Chennai entry in EducationTimeline on /about.
 */
export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "celebal-technologies",
    index: "01",
    role: "Data Science Intern",
    organization: "Celebal Technologies",
    category: "Internship",
    periodLabel: "May–July 2026",
    status: "completed",
    statusLabel: "Internship",
    tone: "cobalt",
    summary:
      "Applied ML and deep learning internship spanning EV forecasting, customer intelligence, CIFAR-10 ANN/CNN comparisons, sequence models (RNN, LSTM, GRU), an MNIST denoising autoencoder, and the Smart Grid Optimization capstone.",
    focus: [
      "EV Forecasting",
      "Customer Intelligence",
      "ANN / CNN / RNN / LSTM / GRU",
      "Autoencoders",
      "Smart Grid Optimization",
    ],
    metrics: [
      {
        label: "EV Forecasting",
        value: "R² 0.89",
        note: "Previously reported notebook figure",
      },
      {
        label: "CIFAR-10",
        value: "~72% vs ~42%",
        note: "CNN vs. ANN approximate accuracy",
      },
      {
        label: "MNIST Autoencoder",
        value: "~89% lower MSE",
        note: "Previously reported denoising result",
      },
    ],
    detailsNote:
      "Reported figures reflect notebook internship experiments — not production deployments.",
    assignments: [
      {
        id: "ev-forecasting",
        title: "EV Delivery Forecasting",
        tag: "Regression · ML",
        objective:
          "Forecast electric vehicle delivery demand from historical dataset features.",
        approach:
          "Exploratory analysis, feature preparation, and supervised regression inside a reproducible notebook.",
        tools: ["Python", "Jupyter Notebook", "Classical ML"],
        result: "Previously reported R²: 0.89.",
        link: {
          label: "Repository",
          href: "https://github.com/akankshakulkarni-hub/data-science-projects-akankshakulkarni",
          external: true,
        },
      },
      {
        id: "customer-intelligence",
        title: "Customer Intelligence System",
        tag: "Classification & Clustering",
        objective:
          "Combine supervised classification and unsupervised clustering to analyze customer segments.",
        approach:
          "Structured preprocessing, segmentation, and classification pipelines.",
        tools: ["Python", "Classification", "Clustering"],
      },
      {
        id: "cifar10",
        title: "CIFAR-10 Image Classification",
        tag: "ANN vs. CNN",
        objective:
          "Compare a fully connected ANN baseline against a CNN on CIFAR-10.",
        approach:
          "Trained and evaluated both architectures under comparable notebook workflows.",
        tools: ["Python", "ANN", "CNN"],
        result:
          "CNN reached ~72% accuracy versus ~42% for the ANN.",
      },
      {
        id: "sequence-models",
        title: "RNN, LSTM & GRU Implementations",
        tag: "Sequence Modeling",
        objective:
          "Compare recurrent architectures and gating mechanisms on sequence tasks.",
        approach:
          "Implemented RNN, LSTM, and GRU variants alongside deep learning text generation work.",
        tools: ["Python", "RNN", "LSTM", "GRU"],
      },
      {
        id: "mnist-autoencoder",
        title: "MNIST Denoising Autoencoder",
        tag: "Autoencoder",
        objective:
          "Reconstruct clean MNIST digits from noisy inputs.",
        approach:
          "Trained a denoising autoencoder minimizing MSE reconstruction loss.",
        tools: ["Python", "Autoencoder", "Deep Learning"],
        result: "Approximately 89% lower MSE reported.",
      },
      {
        id: "smart-grid",
        title: "Smart Grid Optimization",
        tag: "Capstone",
        objective:
          "Analyze half-hourly smart meter readings (~5,500 London households) for forecasting, anomaly detection, and insights.",
        approach:
          "Full methodology and repository details are documented in the Data Science Projects case study.",
        tools: ["Python", "Forecasting", "Clustering", "RAG"],
        link: {
          label: "Case Study",
          href: "/work/data-science-projects",
        },
      },
    ],
  },
  {
    id: "microsoft-innovations-club",
    index: "02",
    role: "Events Head, Board Member & Core Cabinet",
    organization: "Microsoft Innovations Club — VIT Chennai",
    category: "Leadership",
    periodLabel: "2025–Present",
    status: "ongoing",
    statusLabel: "Supporting Role",
    tone: "coral",
    summary:
      "Supporting student club involvement across event planning, team coordination, and stakeholder communication — including team participation around HHRH 5.0, FormulaAI, and TechnoVIT 2026.",
    focus: ["Events Head", "Board Member", "Core Cabinet"],
    detailsNote:
      "Extracurricular organisational involvement — not employment. Initiatives reflect team participation, not sole independent ownership.",
  },
  {
    id: "adriot-technologies-training",
    index: "03",
    role: "Building Agents with Agentic AI",
    organization: "Adriot Technologies",
    category: "Training",
    periodLabel: "19 May–3 July 2026",
    status: "completed",
    statusLabel: "Training",
    tone: "citrus",
    summary:
      "Structured training programme focused on designing and orchestrating agentic AI systems. Completed two hands-on builds: Smart College Assistant and RelayDesk (AI Customer Support Automation).",
    focus: ["LangGraph", "LangChain", "RAG", "Agentic Workflows"],
    detailsNote:
      "Represented accurately as a structured training programme — not employment.",
    assignments: [
      {
        id: "smart-college-assistant-item",
        title: "Smart College Assistant",
        tag: "LangChain + Tools",
        objective:
          "Build a conversational college assistant capable of delegating arithmetic accurately to calculator tools.",
        approach:
          "Integrated LangChain agent orchestration with deterministic calculator tool calls.",
        tools: ["Python", "LangChain", "Calculator Tools"],
        link: {
          label: "Case Study",
          href: "/work/smart-college-assistant",
        },
      },
      {
        id: "relaydesk-item",
        title: "RelayDesk (AI Customer Support Automation)",
        tag: "Multi-Agent + HITL",
        objective:
          "Orchestrate specialized support agents with RAG grounding, memory recall, and human supervisor sign-off for sensitive requests.",
        approach:
          "Built a LangGraph state graph using GPT-4o-mini, FAISS vector store, SQLite memory, and a console approval gate.",
        tools: ["LangGraph", "LangChain", "GPT-4o-mini", "FAISS", "SQLite"],
        link: {
          label: "Case Study",
          href: "/work/relaydesk",
        },
      },
    ],
  },
];

/**
 * Distinct from professional employment.
 * No IBM certificate assets were found in the workspace, so title, ID, date,
 * and verification URL are intentionally left unfabricated pending confirmation.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ibm-certification",
    issuer: "IBM",
    title: "IBM Certification — exact title pending confirmation",
    status: "details-pending",
    periodLabel: "Date pending",
    note: "No certificate PDF/image was found in this workspace. Confirm the exact title, completion date, credential ID, and verification URL to replace this placeholder.",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "vit-chennai",
    institution: "Vellore Institute of Technology, Chennai",
    location: "Chennai",
    credential: "B.Tech — Computer Science and Engineering (Core)",
    period: "2024–2028",
    scoreLabel: "CGPA: 8.52 / 10",
    note: "Previously reported figure.",
  },
  {
    id: "city-pride-pune",
    institution: "City Pride School, Pune",
    location: "Pune",
    credential: "Senior Secondary — Class XII",
    period: "2022–2024",
    scoreLabel: "87.2%",
  },
  {
    id: "podar-pune",
    institution: "Podar International School, Pune",
    location: "Pune",
    credential: "Secondary — Class X",
    period: "2012–2022",
    scoreLabel: "94.4%",
  },
];

export const TECHNICAL_INTERESTS: InterestItem[] = [
  {
    index: "01",
    title: "Intelligent Systems & AI",
    description:
      "Understanding how routing, retrieval, memory, and human review turn language models into predictable workflows.",
  },
  {
    index: "02",
    title: "Application Engineering",
    description:
      "Writing structured full-stack software with clear data schemas, reliable APIs, and calm user interfaces.",
  },
  {
    index: "03",
    title: "Applied Data & ML",
    description:
      "Using baselines, honest evaluation, and reproducible notebooks to understand where ML genuinely helps.",
  },
  {
    index: "04",
    title: "Technology & Business",
    description:
      "Evaluating how technical decisions affect usability, adoption, operational trade-offs, and practical value.",
  },
];
