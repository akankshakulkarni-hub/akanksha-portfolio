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
    organizationNote: {
      before:
        "A global technology company specialising in enterprise AI, data and cloud solutions, Celebal Technologies has grown to a team of ",
      emphasis: "3,000+",
      after: " professionals.",
    },
    category: "Internship",
    periodLabel: "May–July 2026",
    status: "completed",
    statusLabel: "Internship",
    tone: "vermilion",
    summary:
"Applied ML and deep learning internship spanning EV forecasting, customer intelligence, CIFAR-10 ANN/CNN comparisons, sequence models (RNN, LSTM, GRU), an MNIST denoising autoencoder, and the Smart Grid Optimization capstone.",
    metrics: [
      {
        label: "EV Forecasting",
        value: "R² 0.89",
        note: "Experimental notebook result",
      },
      {
        label: "CIFAR-10",
        value: "~72% vs ~42%",
        note: "CNN vs. ANN experimental accuracy",
      },
      {
        label: "MNIST Autoencoder",
        value: "~89% lower MSE",
        note: "Experimental denoising result",
      },
    ],
    detailsNote:
"Reported figures reflect experimental internship notebook results — not production benchmarks or deployed model metrics.",
    assignments: [
      {
        id: "ev-forecasting",
        title: "EV Delivery Forecasting",
        tag: "Regression · ML",
        objective:
"Forecast electric vehicle delivery demand from historical dataset features.",
        approach:
"Exploratory analysis, feature preparation, and supervised regression inside a reproducible notebook.",
        tools: ["Python","Jupyter Notebook","Classical ML"],
        result: "Experimental notebook result: R² 0.89.",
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
        tools: ["Python","Classification","Clustering"],
      },
      {
        id: "cifar10",
        title: "CIFAR-10 Image Classification",
        tag: "ANN vs. CNN",
        objective:
"Compare a fully connected ANN baseline against a CNN on CIFAR-10.",
        approach:
"Trained and evaluated both architectures under comparable notebook workflows.",
        tools: ["Python","ANN","CNN"],
        result:
"Experimental result: CNN reached ~72% accuracy versus ~42% for the ANN.",
      },
      {
        id: "sequence-models",
        title: "RNN, LSTM & GRU Implementations",
        tag: "Sequence Modeling",
        objective:
"Compare recurrent architectures and gating mechanisms on sequence tasks.",
        approach:
"Implemented RNN, LSTM, and GRU variants alongside deep learning text generation work.",
        tools: ["Python","RNN","LSTM","GRU"],
      },
      {
        id: "mnist-autoencoder",
        title: "MNIST Denoising Autoencoder",
        tag: "Autoencoder",
        objective:
"Reconstruct clean MNIST digits from noisy inputs.",
        approach:
"Trained a denoising autoencoder minimizing MSE reconstruction loss.",
        tools: ["Python","Autoencoder","Deep Learning"],
        result: "Experimental result: approximately 89% lower MSE.",
      },
      {
        id: "smart-grid",
        title: "Smart Grid Optimization",
        tag: "Capstone",
        objective:
"Analyze half-hourly smart meter readings (~5,500 London households) for forecasting, anomaly detection, and insights.",
        approach:
"Full methodology and repository details are documented in the Data Science Projects case study.",
        tools: ["Python","Forecasting","Clustering","RAG"],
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
    organization: "Microsoft Innovations Club",
    category: "Leadership",
    periodLabel: "2025–Present",
    status: "ongoing",
    statusLabel: "Supporting Role",
    tone: "ink",
    summary:
"Helping Microsoft Innovations Club run events, coordinate teams and keep stakeholders in the loop — including team participation around HHRH 5.0, FormulaAI, and TechnoVIT 2026.",
    detailsNote:
"Extracurricular organisational involvement — not employment. Initiatives reflect team participation, not sole independent ownership.",
  },
];

/**
 * IBM certification record with direct certificate link.
 * Distinct from professional employment.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ibm-certification",
    issuer: "IBM",
    title: "Building Agents with Agentic AI",
    status: "verified",
    periodLabel: "",
    credentialUrl:
      "https://courses.ibmcep.cognitiveclass.ai/certificates/29501926c8374ef4bb2885103cc3db22",
    note: "",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "vit-chennai",
    institution: "Vellore Institute of Technology, Chennai",
    location: "Chennai",
    description:
      "One of India's leading institutions for engineering and technology — VIT is ranked #16 in Engineering in the NIRF 2025 rankings.",
    credential: "B.Tech — Computer Science and Engineering (Core)",
    period: "2024–2028",
    scoreLabel: "CGPA 8.52/10",
  },
  {
    id: "city-pride-pune",
    institution: "City Pride School, Pune",
    location: "Pune",
    credential: "Senior Secondary — Class XII",
    board: "CBSE",
    period: "2022–2024",
    scoreLabel: "87.2%",
  },
  {
    id: "podar-pune",
    institution: "Podar International School, Pune",
    location: "Pune",
    credential: "Secondary — Class X",
    board: "ICSE",
    period: "2012–2022",
    scoreLabel: "94.4%",
  },
];

export const TECHNICAL_INTERESTS: InterestItem[] = [
  {
    index: "01",
    title: "Intelligent Systems & AI",
    description:
"How routing, retrieval, memory and human review turn language models into workflows you can actually reason about.",
  },
  {
    index: "02",
    title: "Application Engineering",
    description:
"Turning clear data models and API contracts into interfaces that feel calm to use — not just technically alive.",
  },
  {
    index: "03",
    title: "Applied Data & ML",
    description:
"Baselines, honest evaluation and reproducible notebooks, because a model is only useful when you know its limits.",
  },
  {
    index: "04",
    title: "Technology & Business",
    description:
"Reading the trade-offs behind technical choices: usability, adoption, operational cost and where value actually shows up.",
  },
];
