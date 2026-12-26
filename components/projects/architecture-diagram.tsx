"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ArchNode {
  id: string;
  label: string;
  sub: string;
  io: string;
  detail: string;
  tone: "cobalt" | "lime" | "coral" | "teal";
}

const ARCH_DATA: Record<
  string,
  { title: string; subtitle: string; flowNote: string; nodes: ArchNode[] }
> = {
  folioai: {
    title: "FolioAI — Three-Tier MVC & Simulated Broadcast Flow",
    subtitle: "Repository architecture",
    flowNote: "HTTP REST + 5s Socket.io synthetic ticks",
    nodes: [
      {
        id: "client",
        label: "React + Vite Client",
        sub: "Axios · Tailwind CSS",
        io: "UI → REST / WS",
        detail:
          "Tracks investors, multi-asset holdings, risk labels (Low / Medium / High), transaction forms, and CSV export triggers.",
        tone: "lime",
      },
      {
        id: "api",
        label: "Express MVC API",
        sub: "JWT · bcrypt · Socket.io",
        io: "Auth → SQL / Tick",
        detail:
          "Separates routes, controllers, and models with `user` / `admin` role middleware. Emits randomly generated simulated market ticks every 5 seconds.",
        tone: "cobalt",
      },
      {
        id: "db",
        label: "PostgreSQL (BCNF)",
        sub: "pg pool · parameterized SQL",
        io: "Constraints · Joins",
        detail:
          "Normalized tables with foreign keys and CHECK constraints; parameterized `$1, $2` queries power valuation and P&L analytics.",
        tone: "coral",
      },
    ],
  },
  insightdesk: {
    title: "InsightDesk — Hybrid ML & Deterministic Triage",
    subtitle: "`app.py` + `train_model.py` pipeline",
    flowNote: "POST /analyze → sentiment + routing rule",
    nodes: [
      {
        id: "input",
        label: "POST /analyze",
        sub: "Flask JSON endpoint",
        io: "Raw message",
        detail:
          "Validates incoming message text; returns a neutral awaiting-input state on empty submissions.",
        tone: "lime",
      },
      {
        id: "ml",
        label: "TF-IDF + LogReg",
        sub: "joblib model artifacts",
        io: "Polarity + score",
        detail:
          "10,000-feature TF-IDF vectorizer (`ngram_range=(1,2)`) paired with Logistic Regression trained on the public `imdb` dataset.",
        tone: "cobalt",
      },
      {
        id: "rules",
        label: "Intent & Action",
        sub: "Explicit keyword rules",
        io: "Triage decision",
        detail:
          "Flags Complaint (fraud/charge/issue → Escalate), Request (Operations Team), or Inquiry (Automated FAQ) transparently.",
        tone: "coral",
      },
    ],
  },
  "ruralsafe-bhasha-bridge": {
    title: "RuralSafe Bhasha Bridge — Guarded Multilingual Flow",
    subtitle: "Modular JS + Supabase architecture",
    flowNote: "11-language interface → NumericGuard → Audit Log",
    nodes: [
      {
        id: "lang",
        label: "Language & Speech",
        sub: "en · ta · hi · te · bn · kn · ml · mr · gu · pa · or",
        io: "Voice + UI input",
        detail:
          "`config.js`, `language.js`, and `speech.js` manage regional language selection and browser Web Speech synthesis playback.",
        tone: "cobalt",
      },
      {
        id: "guard",
        label: "NumericGuard & Triage",
        sub: "Regex · Lexicon cues",
        io: "Verify ₹ / dates",
        detail:
          "`numeric-guard.js` compares amounts and dates across original vs. mock-translated text while `sentiment.js` and `complaints.js` flag distress & ATM/UPI/Card categories.",
        tone: "lime",
      },
      {
        id: "log",
        label: "Supabase & Role Views",
        sub: "Customer · Officer · Admin",
        io: "Audit record",
        detail:
          "`compliance.js` and `db.js` log compliance events into Supabase connecting all three HTML interfaces.",
        tone: "teal",
      },
    ],
  },
  unishare: {
    title: "UniShare — Protected SPA Route Flow",
    subtitle: "`frontend/src/app/routes.tsx`",
    flowNote: "Client-side React Router + mockData state",
    nodes: [
      {
        id: "public",
        label: "Public Entry",
        sub: "Landing · Login · Signup",
        io: "PublicRoute",
        detail:
          "Redirects authenticated sessions away from login/signup views into the active workspace.",
        tone: "coral",
      },
      {
        id: "guards",
        label: "Discovery Views",
        sub: "Home · Browse · Details",
        io: "ProtectedRoute",
        detail:
          "Guards resource browsing and listing details built with React, TypeScript, Tailwind CSS, Radix UI, and MUI.",
        tone: "cobalt",
      },
      {
        id: "manage",
        label: "Listing Workspace",
        sub: "Create · Dashboard · Profile",
        io: "Local mockData",
        detail:
          "Supports creating and reviewing listings purely in client-side state (no backend server checked into repo).",
        tone: "lime",
      },
    ],
  },
};

const TONE_RING: Record<ArchNode["tone"], string> = {
  cobalt: "border-cobalt bg-cobalt-soft",
  lime: "border-lime bg-lime-soft",
  coral: "border-coral bg-coral-soft",
  teal: "border-teal bg-teal-soft",
};

const TONE_LABEL: Record<ArchNode["tone"], string> = {
  cobalt: "text-cobalt",
  lime: "text-lime",
  coral: "text-coral-ink",
  teal: "text-teal",
};

function FlowConnector() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center py-1 md:w-10 md:py-0"
    >
      {/* Desktop horizontal animated dashed flow */}
      <svg
        viewBox="0 0 40 16"
        fill="none"
        className="hidden h-4 w-10 text-ivory/50 md:block"
      >
        <line
          x1="0"
          y1="8"
          x2="33"
          y2="8"
          stroke="currentColor"
          strokeWidth="1.5"
          className="arch-flow-line"
        />
        <path
          d="M29 3.5 36 8l-7 4.5"
          stroke="var(--lime)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Mobile vertical animated dashed flow */}
      <svg
        viewBox="0 0 16 28"
        fill="none"
        className="h-7 w-4 text-ivory/50 md:hidden"
      >
        <line
          x1="8"
          y1="0"
          x2="8"
          y2="21"
          stroke="currentColor"
          strokeWidth="1.5"
          className="arch-flow-line"
        />
        <path
          d="M3.5 17 8 24l4.5-7"
          stroke="var(--lime)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function ArchitectureDiagram({ slug }: { slug: string }) {
  const data = ARCH_DATA[slug];
  const [selectedId, setSelectedId] = useState(data?.nodes[0]?.id ?? "");

  if (!data) return null;

  const activeNode =
    data.nodes.find((n) => n.id === selectedId) ?? data.nodes[0];

  return (
    <div className="rounded-[var(--radius-panel)] border border-border-strong bg-surface p-5 sm:p-7">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="font-mono text-[10.5px] font-medium text-teal">
            System Architecture
          </p>
          <p className="mt-1 font-display text-lg font-bold text-fg">
            {data.title}
          </p>
        </div>
        <span className="rounded-[4px] border border-border bg-obsidian px-2.5 py-1 font-mono text-[10px] text-fg-subtle">
          {data.flowNote}
        </span>
      </div>

      <div className="flex flex-col items-stretch md:flex-row md:items-center">
        {data.nodes.map((node, idx) => {
          const isSelected = node.id === activeNode.id;
          return (
            <div
              key={node.id}
              className="flex flex-1 flex-col items-stretch md:flex-row md:items-center"
            >
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  "flex-1 rounded-[10px] border p-4 text-left transition-all duration-200",
                  isSelected
                    ? TONE_RING[node.tone]
                    : "border-border bg-obsidian/70 hover:border-border-strong hover:bg-surface-hover"
                )}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className={TONE_LABEL[node.tone]}>0{idx + 1}</span>
                  <span className="text-fg-subtle">{node.io}</span>
                </div>
                <span className="mt-2 block font-display text-lg font-bold leading-tight text-fg">
                  {node.label}
                </span>
                <span className="mt-1 block font-mono text-[10.5px] text-fg-muted">
                  {node.sub}
                </span>
              </button>
              {idx < data.nodes.length - 1 && <FlowConnector />}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          className="mt-5 rounded-[8px] border border-border bg-obsidian/80 px-5 py-4 text-sm leading-relaxed text-fg-muted"
        >
          <span className={cn("font-mono text-xs font-medium", TONE_LABEL[activeNode.tone])}>
            {activeNode.label} —{" "}
          </span>
          {activeNode.detail}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
