import type { Project } from "@/types/portfolio";
import { SITE_PLACEHOLDERS } from "@/data/site";

/**
 * Single source of truth for portfolio projects.
 * Case study pages render the full technical narrative; index/home views
 * use short `tagline` and plate metadata to avoid repeating paragraphs.
 */
export const PROJECT_PLACEHOLDERS = {
  screenshot: SITE_PLACEHOLDERS.projectScreenshot,
  demoUrl: SITE_PLACEHOLDERS.projectDemoUrl,
  smartCollegeAssistantRepository:
    SITE_PLACEHOLDERS.smartCollegeAssistantRepository,
} as const;
export const PROJECTS: Project[] = [
  {
    slug: "folioai",
    index: "01",
    title: "FolioAI",
    subtitle: "Investment Portfolio & Risk Management System",
    shortTitle: "FolioAI",
    tagline:
"Three-tier portfolio tracker with BCNF PostgreSQL, JWT auth, simulated WebSocket updates, and volatility-weighted risk scoring.",
    disciplines: ["Full-Stack","Product & Community"],
    categoryLabel: "FinTech · Full-Stack",
    status: "completed",
    statusLabel: "Full-Stack Product",
    timelineLabel: "GitHub Repo",
    roleLabel: "Full-Stack Developer",
    contextLabel: "Web & Database Engineering",
    featured: true,
    repoUrl:
"https://github.com/akankshakulkarni-hub/investment-portfolio-risk-management-system",
    stack: [
"React",
"Vite",
"Tailwind CSS",
"Node.js",
"Express",
"Socket.io",
"PostgreSQL",
"JWT",
"bcrypt",
    ],
    highlights: [
"BCNF-normalized PostgreSQL schema with parameterized SQL (`$1, $2`) and `user` / `admin` role middleware.",
"BUY / SELL / DEPOSIT / WITHDRAW transaction ledger with CSV export.",
"Simulated Socket.io market updates every 5s (demonstration values, not live market quotes).",
"Volatility-weighted portfolio risk scoring classified as Low, Medium, or High.",
    ],
    plate: {
      code: "FIN. 01",
      motif: "portfolio",
      tone: "bottle",
      subtitle: "Risk Scoring · Simulated Feed",
      annotations: ["BCNF POSTGRES","SOCKET.IO (SIM.)","JWT / BCRYPT"],
    },
    outcomeNote:
"Disclosure: Market price updates pushed through Socket.io are randomly generated simulated values created for demonstration. FolioAI does not connect to a live stock exchange feed.",
    disclosureLabel: "Simulated market feed",
    disclosureTone: "experimental",
    deepDives: [
      {
        title: "Database Normalization & Integrity",
        subtitle: "PostgreSQL · BCNF Schema",
        details: [
"Normalized to Boyce-Codd Normal Form (BCNF) with primary keys, foreign keys, and CHECK constraints.",
"Accessed via the `pg` connection pool using parameterized SQL queries throughout models.",
"Multi-table SQL joins compute portfolio valuations, profit/loss percentages, and top-performing holdings.",
        ],
      },
      {
        title: "Authentication & Role Middleware",
        subtitle: "JWT · bcrypt",
        details: [
"Passwords hashed with bcrypt prior to persistence.",
"JWT-based authentication protects private endpoints with `user` and `admin` role checks.",
        ],
      },
      {
        title: "Simulated Market Feed",
        subtitle: "Socket.io · 5s Cadence",
        details: [
"Express server broadcasts synthetic price updates every 5 seconds over WebSockets to exercise real-time UI state with zero paid market APIs.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "The Problem & Motivation",
        paragraphs: [
"Tracking holdings across equities, debt, gold, real estate, crypto, and mutual funds fragments quickly — and raw balances rarely communicate risk exposure.",
"FolioAI brings portfolio tracking, transaction auditing, and interpretable risk tiers (Low, Medium, High) together on a strict relational foundation.",
        ],
      },
      {
        id: "approach",
        index: "02",
        heading: "Approach",
        paragraphs: [
"Started with relational modeling and MVC API boundaries before UI polish, treating financial consistency, security fundamentals, and honest labeling of simulated prices as core requirements.",
        ],
        bullets: [
"React + Vite client, Express MVC REST API (routes, controllers, models), and PostgreSQL storage.",
"Explicit BUY, SELL, DEPOSIT, and WITHDRAW ledger with CSV export.",
"Clear UI disclosure that WebSocket ticks are simulated.",
        ],
      },
      {
        id: "architecture",
        index: "03",
        heading: "System Architecture",
        paragraphs: [
"Requests travel from React/Axios through role-aware Express middleware into controller logic and parameterized PostgreSQL model queries, while Socket.io broadcasts synthetic price ticks every 5 seconds.",
        ],
      },
      {
        id: "decisions",
        index: "04",
        heading: "Technical Decisions",
        paragraphs: [
"Choices prioritized integrity and debuggability over unnecessary complexity: ",
        ],
        bullets: [
"BCNF-normalized schema with foreign keys and CHECK constraints.",
"Parameterized SQL queries (`$1, $2`) to prevent SQL injection.",
"Volatility-weighted risk score mapped into plain Low / Medium / High bands.",
        ],
      },
      {
        id: "learnings",
        index: "05",
        heading: "Learnings & Next Steps",
        paragraphs: [
"Normalizing the schema early made multi-table valuation and P&L queries straightforward. Next steps include optional read-only historical datasets for backtesting and automated API integration tests.",
        ],
      },
    ],
  },
  {
    slug: "relaydesk",
    index: "02",
    title: "RelayDesk",
    subtitle: "AI Customer Support Automation",
    shortTitle: "RelayDesk",
    tagline:
"LangGraph multi-agent support workflow with intent routing, FAISS RAG, SQLite memory, and human supervisor approval.",
    disciplines: ["AI & Agents","Product & Community"],
    categoryLabel: "Agentic AI · RAG",
    status: "completed",
    statusLabel: "Agentic Workflow",
    timelineLabel: "GitHub Repo",
    roleLabel: "AI Builder",
    contextLabel: "Applied Agentic AI Project",
    featured: true,
    repoUrl:
"https://github.com/akankshakulkarni-hub/Agentic_AI_Customer_Support_Automation",
    stack: ["Python","LangGraph","LangChain","GPT-4o-mini","FAISS","SQLite"],
    highlights: [
"GPT-4o-mini intent classification routing across Sales, Technical, Billing, Account, and Memory Recall.",
"FAISS RAG pipeline indexed over 4 internal knowledge base documents (policy, pricing, manual, FAQ).",
"Persistent SQLite conversation history loaded at graph entry and saved post-delivery.",
"Console-based human approval gate before refunds, cancellations, or account closures.",
    ],
    plate: {
      code: "AGT. 02",
      motif: "agents",
      tone: "vermilion",
      subtitle: "LangGraph · Multi-Agent Routing",
      annotations: ["GPT-4O-MINI","FAISS RAG","HITL GATE"],
    },
    outcomeNote:
"Diagrams and terminal screenshots below come directly from the RelayDesk GitHub repository.",
    disclosureLabel: "Repository assets",
    disclosureTone: "neutral",
    media: [
      {
        src: "/projects/relaydesk/WORKFLOW_DIAGRAM_CUSTOMER_SUPPORT.png",
        alt: "RelayDesk LangGraph customer support workflow diagram showing SQLite memory loading, intent classification, conditional routing to Sales/Technical/Billing/Account/Memory agents, human approval node, supervisor agent, final response, and memory persistence.",
        caption:
"Workflow diagram (`WORKFLOW_DIAGRAM_CUSTOMER_SUPPORT.png`).",
        kind: "diagram",
        width: 836,
        height: 887,
        themeSurface: "light",
      },
      {
        src: "/projects/relaydesk/human-in-the-loop.png",
        alt: "Terminal screenshot showing Billing Agent flagging a high-risk refund request for CUST_9088 and awaiting console supervisor approval.",
        caption:
"Human-in-the-loop execution (`human-in-the-loop.png`): refund request paused for supervisor approval.",
        kind: "output",
        width: 1442,
        height: 545,
        themeSurface: "dark",
      },
      {
        src: "/projects/relaydesk/agent_routing.png",
        alt: "Terminal screenshot showing router dispatching to memory_recall_agent and supervisor agent finalizing the response.",
        caption:
"Conditional routing (`agent_routing.png`): router dispatching to Memory Recall and Supervisor agents.",
        kind: "output",
        width: 592,
        height: 167,
        themeSurface: "dark",
      },
      {
        src: "/projects/relaydesk/memory_recall_agent.png",
        alt: "Terminal screenshot of Memory Recall Agent pulling prior conversation history from SQLite.",
        caption:
"Memory recall output (`memory_recall_agent.png`): retrieving prior customer interaction context.",
        kind: "output",
        width: 1432,
        height: 467,
        themeSurface: "dark",
      },
      {
        src: "/projects/relaydesk/final_response.png",
        alt: "Terminal screenshot of final polished response returned after supervisor validation.",
        caption:
"Supervisor output (`final_response.png`): validated final response ready for delivery.",
        kind: "output",
        width: 1445,
        height: 236,
        themeSurface: "dark",
      },
    ],
    deepDives: [
      {
        title: "Knowledge Base & FAISS Retrieval",
        subtitle: "4 Grounding Documents",
        details: [
"`company_policy.txt`: refund, cancellation, and support policies.",
"`pricing_guide.txt`: subscription plans and pricing details.",
"`technical_manual.txt`: technical troubleshooting steps.",
"`faq.txt`: frequently asked customer questions.",
        ],
      },
      {
        title: "Human-in-the-Loop Safety Boundary",
        subtitle: "Conditional Graph Edge",
        details: [
"Refunds, cancellations, and account closures pause at the Human Approval node.",
"Displays customer ID, request type, query, and draft preview for explicit `yes/no` supervisor sign-off.",
        ],
      },
      {
        title: "Persistent Memory Lifecycle",
        subtitle: "SQLite (`memory.db`)",
        details: [
"Load Memory retrieves prior history before intent classification; Save to Memory persists the finalized turn.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "Why Single Prompts Fall Short",
        paragraphs: [
"Customer support carries uneven risk — a pricing FAQ is low stakes, while a refund or account closure requires human review. Monolithic prompts blur routing, retrieval, memory, and safety into one opaque step.",
        ],
      },
      {
        id: "approach",
        index: "02",
        heading: "Multi-Agent Approach",
        paragraphs: [
"RelayDesk splits responsibilities into explicit LangGraph nodes: memory loading, intent classification, domain handling, approval gating, supervisor review, and persistence.",
        ],
        bullets: [
"4 specialized department agents: Sales, Technical, Billing, and Account.",
"Memory Recall agent for context-dependent follow-ups.",
"Supervisor agent validating replies against FAISS-retrieved docs.",
        ],
      },
      {
        id: "architecture",
        index: "03",
        heading: "Workflow Diagram",
        paragraphs: [
"Actual workflow diagram pulled directly from the RelayDesk repository: ",
        ],
      },
      {
        id: "implementation",
        index: "04",
        heading: "Sample Outputs",
        paragraphs: [
"Console captures from the repository showing conditional routing, memory recall, high-risk refund review (`CUST_9088`), and finalized output: ",
        ],
      },
      {
        id: "learnings",
        index: "05",
        heading: "Learnings & Next Steps",
        paragraphs: [
"Reliable agentic workflows depend mostly on boundary design — knowing when automation should pause matters as much as generation quality. Future iterations could wrap the CLI approval prompt in a web queue and add automated routing evaluation tests.",
        ],
      },
    ],
  },
  {
    slug: "unishare",
    index: "03",
    title: "UniShare",
    subtitle: "Community Resource Sharing Platform",
    shortTitle: "UniShare",
    tagline:
"Live React & TypeScript community resource-sharing SPA built around client-side mock workflows.",
    disciplines: ["Frontend", "Product & Community"],
    categoryLabel: "Frontend · Live App",
    status: "prototype",
    statusLabel: "Live Frontend",
    timelineLabel: "Deployed SPA",
    roleLabel: "Frontend Developer",
    contextLabel: "Web Programming Project",
    featured: true,
    liveUrl: "https://webpro-84bj.onrender.com/",
    repoUrl: "https://github.com/akankshakulkarni-hub/unishare-web-prog-project",
    stack: [
"React",
"TypeScript",
"Vite",
"Tailwind CSS",
"React Router",
"Radix UI",
"MUI",
"Recharts",
"Motion",
    ],
    highlights: [
"Live deployment on Render (`webpro-84bj.onrender.com`).",
"React Router views: Landing, Login/Signup, Home, Browse, Listing Details, Create Listing, Dashboard and Profile.",
"ProtectedRoute and PublicRoute guards, with local request state for pending, approved, rejected and completed listings.",
"All data lives in client-side `mockData`; no backend API or database is included.",
    ],
    plate: {
      code: "WEB. 03",
      motif: "unishare",
      tone: "ink",
      subtitle: "Community Sharing · Live SPA",
      annotations: ["REACT ROUTER","TYPESCRIPT","LIVE ON RENDER"],
    },
    outcomeNote:
"Scope note: The repository contains the `frontend/` SPA backed by client-side `mockData` utilities; no backend server is included.",
    disclosureLabel: "Frontend-only scope",
    disclosureTone: "neutral",
    deepDives: [
      {
        title: "Route Guard Structure",
        subtitle: "React Router",
        details: [
"PublicRoute redirects signed-in sessions away from `/login` and `/signup`.",
"ProtectedRoute guards workspace routes (`Home`, `Browse`, `ListingDetails`, `CreateListing`, `Dashboard`, `Profile`).",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "Product Concept",
        paragraphs: [
"Campus resource sharing typically scatters across chat groups. UniShare consolidates browsing, listing details, and item management into clear, predictable views.",
        ],
      },
      {
        id: "architecture",
        index: "02",
        heading: "Frontend Architecture",
        paragraphs: [
"Organized under `frontend/src/app` with dedicated route pages, shared components, context, types, and mock data helpers so every user flow is navigable end-to-end.",
        ],
      },
      {
        id: "learnings",
        index: "03",
        heading: "Limitations & Next Steps",
        paragraphs: [
"The deployed Render build runs purely client-side using `mockData` — replacing mock state with a REST + PostgreSQL backend would be the natural next milestone.",
        ],
      },
    ],
  },
  {
    slug: "insightdesk",
    index: "04",
    title: "InsightDesk",
    subtitle: "Banking Sentiment Analyzer",
    shortTitle: "InsightDesk",
    tagline:
"Flask app pairing a scikit-learn TF-IDF + Logistic Regression classifier (trained on IMDB) with deterministic banking intent routing.",
    disciplines: ["Data Science & ML","AI & Agents"],
    categoryLabel: "NLP · Flask App",
    status: "prototype",
    statusLabel: "ML Web App",
    timelineLabel: "GitHub Repo",
    roleLabel: "ML & Backend Developer",
    contextLabel: "Applied NLP Prototype",
    featured: true,
    repoUrl:
"https://github.com/akankshakulkarni-hub/insightdesk-sentiment-analyzer-banking",
    stack: [
"Python",
"Flask",
"scikit-learn",
"TF-IDF",
"Logistic Regression",
"joblib",
    ],
    highlights: [
"`/analyze` REST API returning sentiment, intent, confidence, and recommended action.",
"Maps Complaint → Escalate, Request → Operations Team, Inquiry → Automated FAQ.",
"10k-feature TF-IDF (`ngram_range=(1,2)`) + Logistic Regression saved via `joblib`.",
    ],
    plate: {
      code: "NLP. 04",
      motif: "sentiment",
      tone: "vermilion",
      subtitle: "Flask · Intent & Action Router",
      annotations: ["TF-IDF + LR","/ANALYZE API","TRIAGE RULES"],
    },
    outcomeNote:
"Model transparency: `train_model.py` trains the baseline classifier on the public `imdb` dataset and pairs it with banking keyword intent rules inside `app.py`.",
    disclosureLabel: "Model transparency",
    disclosureTone: "neutral",
    deepDives: [
      {
        title: "Training Script (`train_model.py`)",
        subtitle: "scikit-learn · joblib",
        details: [
"Uses `TfidfVectorizer(max_features=10000, ngram_range=(1,2), stop_words='english')`.",
"Trained with `LogisticRegression(max_iter=200)` on IMDB splits and serialized as `.pkl` artifacts.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "Problem Framing",
        paragraphs: [
"Financial support queues cannot treat a fraud alert like a routine FAQ. InsightDesk pairs lightweight sentiment scoring with readable triage rules so outputs map directly to operational actions.",
        ],
      },
      {
        id: "architecture",
        index: "02",
        heading: "Request Pipeline",
        paragraphs: [
"Submitted text hits `/analyze`, is transformed with the saved TF-IDF vectorizer, scored by Logistic Regression, scanned by `detect_intent()`, and returned alongside `recommend_action()`.",
        ],
      },
      {
        id: "learnings",
        index: "03",
        heading: "Limitations & Next Steps",
        paragraphs: [
"Because the baseline model was trained on IMDB reviews, domain shift is the clearest limitation. Training on labeled banking complaint text and adding automated API tests would be the highest-leverage next step.",
        ],
      },
    ],
  },
  {
    slug: "ruralsafe-bhasha-bridge",
    index: "05",
    title: "RuralSafe Bhasha Bridge",
    shortTitle: "RuralSafe Bridge",
    tagline:
"Multilingual rural banking complaint prototype with an 11-language interface (English + 10 Indian languages), browser speech synthesis and numeric verification.",
    disciplines: ["Frontend","Product & Community"],
    categoryLabel: "Civic Tech · UX",
    status: "prototype",
    statusLabel: "Prototype",
    timelineLabel: "GitHub Repo",
    roleLabel: "Developer",
    contextLabel: "Accessibility & Regional Banking Prototype",
    featured: true,
    repoUrl: "https://github.com/akankshakulkarni-hub/rural-bhasha-bridge",
    stack: ["HTML","CSS","JavaScript","Supabase","Web Speech API"],
    highlights: [
"11-language interface (`en`, `ta`, `hi`, `te`, `bn`, `kn`, `ml`, `mr`, `gu`, `pa`, `or`) with client-side UI strings and native speech codes.",
"Separate `customer.html`, `officer.html` and `admin.html` workflows.",
"`NumericGuard` regex check verifying monetary amounts and dates survive translation.",
"Lexicon distress detection and compliance event logging through Supabase.",
    ],
    plate: {
      code: "UX. 05",
      motif: "bhasha",
      tone: "ink",
      subtitle: "11 Languages · Numeric Guard",
      annotations: ["WEB SPEECH","SUPABASE","COMPLIANCE LOG"],
    },
    outcomeNote:
"Prototype disclosure: client-side string and mock translation helpers, lexicon sentiment checks, browser Web Speech synthesis and a Supabase-backed demo data layer.",
    disclosureLabel: "Prototype disclosure",
    disclosureTone: "experimental",
    deepDives: [
      {
        title: "NumericGuard (`numeric-guard.js`)",
        subtitle: "Deterministic Check",
        details: [
"Extracts currency amounts and dates from original and translated strings via regex to catch altered numbers before officer review.",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "Trust in Multilingual Banking",
        paragraphs: [
"Reporting ATM, UPI, or card issues across regional languages carries two acute risks: comprehension barriers without voice guidance, and silent translation errors changing rupee amounts or dates.",
        ],
      },
      {
        id: "architecture",
        index: "02",
        heading: "Modular Client Architecture",
        paragraphs: [
"Built without framework overhead using focused JS modules (`language.js`, `speech.js`, `numeric-guard.js`, `sentiment.js`, `complaints.js`, `compliance.js`, `db.js`) connecting customer, officer, and admin pages.",
        ],
      },
      {
        id: "learnings",
        index: "03",
        heading: "Trade-Offs & Next Steps",
        paragraphs: [
"Mock translations and lexicon checks keep the prototype runnable with zero paid APIs. Moving forward would involve a production translation API, tighter Supabase RLS policies, and cross-device voice testing.",
        ],
      },
    ],
  },
  {
    slug: "data-science-projects",
    index: "06",
    title: "Data Science Projects",
    subtitle: "ML, Deep Learning & Smart Grid Capstone Collection",
    shortTitle: "Data Science Lab",
    tagline:
"Single curated repository covering eight applied ML, deep learning and RAG notebooks plus the 27-section London Smart Meters optimization capstone.",
    disciplines: ["Data Science & ML","AI & Agents"],
    categoryLabel: "Data Science · Capstone",
    status: "completed",
    statusLabel: "Collection + Capstone",
    timelineLabel: "Notebook Collection",
    roleLabel: "Author",
    contextLabel: "Applied ML & Smart Grid Capstone",
    featured: false,
    repoUrl:
"https://github.com/akankshakulkarni-hub/data-science-projects-akankshakulkarni",
    stack: [
"Python",
"Jupyter Notebook",
"Machine Learning",
"Deep Learning",
"Clustering",
"RAG",
    ],
    highlights: [
"EV Delivery Forecasting (experimental notebook result: R² 0.89).",
"CIFAR-10 comparison: CNN (~72%) vs. ANN (~42%).",
"MNIST denoising autoencoder (experimental result: ~89% lower MSE).",
"Autonomous Energy Optimization Platform for Smart Grids (~5,500 households, 27-section pipeline).",
    ],
    plate: {
      code: "ML. 06",
      motif: "datascience",
      tone: "bottle",
      subtitle: "Notebooks & Smart Grid Capstone",
      annotations: ["EV R² 0.89","CNN ~72%","SMART GRIDS"],
    },
    outcomeNote:
"Figures reflect experimental notebook results — not production benchmarks. The Smart Grid Optimization capstone is documented here because no separate repository is published.",
    disclosureLabel: "Experimental notebook results",
    disclosureTone: "experimental",
    deepDives: [
      {
        title: "Files in Repository",
        subtitle: "Project Artifacts",
        details: [
"`EV Delivery Forecasting_ML.ipynb`",
"`Customer Intelligence System_Classification and Clustering.ipynb`",
"`CIFAR 10 Image Classification.ipynb`",
"`Denoising Autoencoder on MNIST.ipynb`",
"`Text Generation_Deep Learning.ipynb`",
"`Retrieval Augmented Generation(RAG) for custom documents.ipynb`",
"`Agentic AI pipeline.ipynb` & `Python_Probability.ipynb`",
"`Autonomous_Energy_Optimization_Platform_Smart_Grids/`",
        ],
      },
    ],
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "Why One Collection",
        paragraphs: [
"Grouping these notebooks under one entry preserves clarity instead of inflating project count, while keeping the full methodology and repo accessible in one click.",
        ],
      },
      {
        id: "smart-grid",
        index: "02",
        heading: "Smart Grid Optimization Capstone",
        paragraphs: [
"Uses the Kaggle Smart Meters in London dataset (~5,500 households, half-hourly readings, weather data) in a 27-section pipeline covering chunked scanning, Acorn-stratified sampling, forecasting, clustering, anomaly detection, and a RAG/multi-agent explanation layer.",
        ],
      },
      {
        id: "learnings",
        index: "03",
        heading: "Takeaways",
        paragraphs: [
"Comparing simple baselines against deeper models — and processing large datasets in memory-safe chunks — proved more instructive than chasing model size alone.",
        ],
      },
    ],
  },
  {
    slug: "smart-college-assistant",
    index: "07",
    title: "Smart College Assistant",
    subtitle: "LangChain Tool-Augmented Assistant",
    shortTitle: "College Assistant",
    tagline:
"LangChain conversational assistant integrating deterministic calculator tools for reliable numerical reasoning.",
    disciplines: ["AI & Agents"],
    categoryLabel: "LangChain · Tools",
    status: "completed",
    statusLabel: "AI Prototype",
    timelineLabel: "Tool Calling",
    roleLabel: "AI Builder",
    contextLabel: "Applied AI Exploration",
    featured: false,
    stack: ["Python", "LangChain", "Tool Calling", "Calculator Tools"],
    highlights: [
"Delegates numerical calculations to deterministic calculator tools instead of raw token prediction.",
"Served as an early stepping stone toward the multi-agent RelayDesk architecture.",
    ],
    plate: {
      code: "EDU. 07",
      motif: "college",
      tone: "vermilion",
      subtitle: "LangChain · Tool-Augmented Q&A",
      annotations: ["LANGCHAIN","CALC TOOLS","NO PUBLIC REPO"],
    },
    outcomeNote:
"No public repository URL is published for this project yet.",
    disclosureLabel: "Repository not published",
    disclosureTone: "neutral",
    sections: [
      {
        id: "problem",
        index: "01",
        heading: "Why Tool Calling Matters",
        paragraphs: [
"Language models explain concepts well but frequently slip on exact arithmetic. Wiring deterministic calculator tools into a LangChain agent separates language understanding from computation.",
        ],
      },
      {
        id: "learnings",
        index: "02",
        heading: "Next Progression",
        paragraphs: [
"The patterns explored here directly informed the more structured routing, retrieval, and approval gates used later in RelayDesk.",
        ],
      },
    ],
  },
];

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
