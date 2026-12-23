"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ArchNode {
  id: string;
  label: string;
  sub: string;
  detail: string;
  tone: "cobalt" | "citrus" | "coral";
}

const ARCH_DATA: Record<string, { title: string; subtitle: string; nodes: ArchNode[] }> = {
  folioai: {
    title: "Three-Tier FolioAI Request & Broadcast Flow",
    subtitle: "Illustrative architecture diagram matching verified repo structure",
    nodes: [
      {
        id: "client",
        label: "React + Vite UI",
        sub: "Axios · Tailwind CSS",
        detail:
          "Investor views, portfolio risk indicators, transaction history forms, and CSV export triggers.",
        tone: "citrus",
      },
      {
        id: "api",
        label: "Express MVC API",
        sub: "JWT · bcrypt · Socket.io",
        detail:
          "Separates routes, controllers, and models with role-based middleware (`user` / `admin`). Broadcasts synthetic market updates every 5s via Socket.io.",
        tone: "cobalt",
      },
      {
        id: "db",
        label: "PostgreSQL (BCNF)",
        sub: "pg pool · parameterized SQL",
        detail:
          "Normalized relational tables with foreign keys, CHECK constraints, and multi-table SQL analytics queries for valuation and P&L.",
        tone: "coral",
      },
    ],
  },
  insightdesk: {
    title: "InsightDesk `/analyze` Triage Pipeline",
    subtitle: "Illustrative flow matching `app.py` and `train_model.py`",
    nodes: [
      {
        id: "input",
        label: "Flask POST /analyze",
        sub: "Customer Message JSON",
        detail:
          "Accepts message payload from the web UI; returns a neutral awaiting-input response for blank messages.",
        tone: "citrus",
      },
      {
        id: "ml",
        label: "TF-IDF + LogReg",
        sub: "joblib Artifacts",
        detail:
          "Loads `vectorizer.pkl` (10k features, unigrams+bigrams) and `sentiment_model.pkl` trained on IMDB to score sentiment & confidence.",
        tone: "cobalt",
      },
      {
        id: "rules",
        label: "Intent & Action Router",
        sub: "Deterministic Rules",
        detail:
          "Classifies Complaint (fraud/charge/issue → Escalate), Request (Operations Team), or Inquiry (Automated FAQ).",
        tone: "coral",
      },
    ],
  },
  "ruralsafe-bhasha-bridge": {
    title: "RuralSafe Bhasha Bridge Module Flow",
    subtitle: "Illustrative client-side & Supabase flow matching repo files",
    nodes: [
      {
        id: "lang",
        label: "Language & Speech",
        sub: "6 Indian Languages",
        detail:
          "`config.js`, `language.js`, and `speech.js` handle selection across Tamil, Telugu, Bengali, Hindi, Kannada, Malayalam plus Web Speech synthesis.",
        tone: "cobalt",
      },
      {
        id: "guard",
        label: "Guard & Triage",
        sub: "NumericGuard · Sentiment",
        detail:
          "`numeric-guard.js` checks amounts/dates across original vs. mock-translated text while `sentiment.js` and `complaints.js` detect distress cues and categories.",
        tone: "citrus",
      },
      {
        id: "log",
        label: "Compliance & Views",
        sub: "Supabase · 3 Roles",
        detail:
          "`compliance.js` and `db.js` log audit events into Supabase connecting `customer.html`, `officer.html`, and `admin.html`.",
        tone: "coral",
      },
    ],
  },
  unishare: {
    title: "UniShare SPA Route Architecture",
    subtitle: "Illustrative diagram matching `frontend/src/app/routes.tsx`",
    nodes: [
      {
        id: "public",
        label: "Public Entry",
        sub: "Landing · Login · Signup",
        detail:
          "PublicRoute redirects active sessions away from login/signup screens back into the main workspace.",
        tone: "coral",
      },
      {
        id: "guards",
        label: "Protected Workspace",
        sub: "Home · Browse · Details",
        detail:
          "ProtectedRoute guards discovery and listing details flows rendered with React Router, Radix UI, MUI, and Tailwind CSS.",
        tone: "cobalt",
      },
      {
        id: "manage",
        label: "Manage & State",
        sub: "Create · Dashboard · Profile",
        detail:
          "Listing management flows backed by client-side `mockData` utilities (no backend checked into repo).",
        tone: "citrus",
      },
    ],
  },
};

export function ArchitectureDiagram({ slug }: { slug: string }) {
  const data = ARCH_DATA[slug];
  const [selectedId, setSelectedId] = useState(data?.nodes[0]?.id ?? "");

  if (!data) return null;

  const activeNode =
    data.nodes.find((n) => n.id === selectedId) ?? data.nodes[0];

  return (
    <div className="rounded-3xl border border-border-strong bg-surface/65 p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-cobalt-bright">
            Interactive Architecture
          </p>
          <p className="mt-1 font-sans text-sm font-semibold text-fg">
            {data.title}
          </p>
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-fg-subtle">
          {data.subtitle}
        </span>
      </div>

      <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {data.nodes.map((node, idx) => {
          const isSelected = node.id === activeNode.id;
          return (
            <div
              key={node.id}
              className="flex flex-1 flex-col items-stretch gap-3 md:flex-row md:items-center"
            >
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  "flex-1 rounded-2xl border p-4 text-left transition-all",
                  isSelected
                    ? node.tone === "citrus"
                      ? "border-citrus bg-citrus-soft"
                      : node.tone === "coral"
                        ? "border-coral bg-coral-soft"
                        : "border-cobalt bg-cobalt-soft"
                    : "border-border bg-bg/60 hover:border-border-strong"
                )}
              >
                <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg-subtle">
                  0{idx + 1} · {node.sub}
                </span>
                <span className="mt-1.5 block font-editorial text-2xl leading-tight text-fg">
                  {node.label}
                </span>
              </button>
              {idx < data.nodes.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="mx-auto h-4 w-4 shrink-0 rotate-90 text-fg-subtle md:rotate-0"
                />
              )}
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
          className="mt-4 rounded-2xl border border-border bg-bg/80 p-4 text-sm leading-relaxed text-fg-muted"
        >
          <strong className="font-medium text-fg">{activeNode.label}: </strong>
          {activeNode.detail}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
