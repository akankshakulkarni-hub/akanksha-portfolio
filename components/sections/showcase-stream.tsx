"use client";

import { cn } from "@/lib/utils";

type Accent = "coral" | "lime" | "cobalt" | "teal";

interface StreamChip {
  label: string;
  tag: string;
  accent: Accent;
  glyph: "node" | "bars" | "grid" | "wave" | "shield" | "loop";
}

/**
 * Strictly verified technologies, tools, and project concepts present across
 * Akanksha's repositories and work. Zero invented tools.
 */
const ROW_TOP: StreamChip[] = [
  { label: "LangGraph", tag: "Agents", accent: "cobalt", glyph: "node" },
  { label: "PostgreSQL", tag: "BCNF", accent: "teal", glyph: "grid" },
  { label: "React & TypeScript", tag: "Frontend", accent: "coral", glyph: "bars" },
  { label: "FAISS RAG", tag: "Retrieval", accent: "lime", glyph: "wave" },
  { label: "Human-in-the-Loop", tag: "Safety", accent: "coral", glyph: "shield" },
  { label: "Node.js & Express", tag: "API", accent: "cobalt", glyph: "loop" },
  { label: "SQLite Memory", tag: "State", accent: "teal", glyph: "grid" },
  { label: "Socket.io (Sim.)", tag: "Realtime", accent: "lime", glyph: "wave" },
];

const ROW_BOTTOM: StreamChip[] = [
  { label: "GPT-4o-mini", tag: "LLM", accent: "coral", glyph: "node" },
  { label: "Flask & scikit-learn", tag: "NLP", accent: "cobalt", glyph: "bars" },
  { label: "TF-IDF + LogReg", tag: "ML", accent: "lime", glyph: "bars" },
  { label: "Next.js & Tailwind", tag: "Web", accent: "teal", glyph: "grid" },
  { label: "Web Speech API", tag: "11 Langs", accent: "coral", glyph: "wave" },
  { label: "NumericGuard", tag: "Verify", accent: "lime", glyph: "shield" },
  { label: "JWT · bcrypt", tag: "Auth", accent: "cobalt", glyph: "shield" },
  { label: "Supabase", tag: "Data", accent: "teal", glyph: "loop" },
];

const ACCENT_DOT: Record<Accent, string> = {
  coral: "text-coral bg-coral/15 border-coral/35",
  lime: "text-lime bg-lime/15 border-lime/35",
  cobalt: "text-cobalt bg-cobalt/15 border-cobalt/35",
  teal: "text-teal bg-teal/15 border-teal/35",
};

function MiniGlyph({ kind }: { kind: StreamChip["glyph"] }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      {kind === "node" && (
        <>
          <circle cx="4" cy="8" r="2" fill="currentColor" />
          <circle cx="12" cy="4" r="1.75" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="1.75" stroke="currentColor" strokeWidth="1.2" />
          <path d="M6 7.2 10.3 4.8M6 8.8l4.3 2.4" stroke="currentColor" strokeWidth="1.1" />
        </>
      )}
      {kind === "bars" && (
        <>
          <rect x="2" y="8" width="2.5" height="6" rx="0.6" fill="currentColor" />
          <rect x="6.75" y="4" width="2.5" height="10" rx="0.6" fill="currentColor" fillOpacity="0.8" />
          <rect x="11.5" y="6" width="2.5" height="8" rx="0.6" fill="currentColor" fillOpacity="0.55" />
        </>
      )}
      {kind === "grid" && (
        <>
          <rect x="2" y="2" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
          <rect x="9" y="2" width="5" height="5" rx="0.8" fill="currentColor" fillOpacity="0.45" />
          <rect x="2" y="9" width="5" height="5" rx="0.8" fill="currentColor" fillOpacity="0.45" />
          <rect x="9" y="9" width="5" height="5" rx="0.8" stroke="currentColor" strokeWidth="1.2" />
        </>
      )}
      {kind === "wave" && (
        <path
          d="M1.5 8c2-5 4-5 6.5 0s4.5 5 6.5 0"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
      {kind === "shield" && (
        <path
          d="M8 1.8 13 3.8v4.1c0 3-2.1 5.1-5 6.3-2.9-1.2-5-3.3-5-6.3V3.8L8 1.8Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      )}
      {kind === "loop" && (
        <>
          <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.2" strokeDasharray="18 8" />
          <circle cx="8" cy="2.8" r="1.5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function StreamTile({ item }: { item: StreamChip }) {
  return (
    <div className="group flex shrink-0 items-center gap-3 rounded-[10px] border border-border bg-surface px-4 py-2.5 transition-colors duration-200 hover:border-border-strong hover:bg-surface-hover">
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-[7px] border",
          ACCENT_DOT[item.accent]
        )}
      >
        <MiniGlyph kind={item.glyph} />
      </span>
      <div className="flex items-baseline gap-2.5">
        <span className="whitespace-nowrap font-sans text-[13.5px] font-medium text-fg">
          {item.label}
        </span>
        <span className="whitespace-nowrap font-mono text-[10px] text-fg-subtle">
          {item.tag}
        </span>
      </div>
    </div>
  );
}

/**
 * Dual opposing horizontal showcase stream featuring verified tools, frameworks,
 * and concepts used across Akanksha's projects. Pauses smoothly on hover and
 * freezes cleanly under prefers-reduced-motion.
 */
export function ShowcaseStream() {
  return (
    <section
      aria-label="Technologies and concepts used across projects"
      className="stream-band relative overflow-hidden border-y border-border bg-surface-alt py-7 sm:py-8"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-surface-alt to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-surface-alt to-transparent sm:w-28"
      />

      <div className="space-y-3">
        {/* Row 1 — drifts left */}
        <div className="stream-left flex w-max gap-3">
          <div className="flex gap-3">
            {ROW_TOP.map((item) => (
              <StreamTile key={`t1-${item.label}`} item={item} />
            ))}
          </div>
          <div aria-hidden="true" className="flex gap-3">
            {ROW_TOP.map((item) => (
              <StreamTile key={`t2-${item.label}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 — drifts right */}
        <div className="stream-right flex w-max gap-3">
          <div className="flex gap-3">
            {ROW_BOTTOM.map((item) => (
              <StreamTile key={`b1-${item.label}`} item={item} />
            ))}
          </div>
          <div aria-hidden="true" className="flex gap-3">
            {ROW_BOTTOM.map((item) => (
              <StreamTile key={`b2-${item.label}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
