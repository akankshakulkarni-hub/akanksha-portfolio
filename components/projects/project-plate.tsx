import {
  ArrowRight,
  Calculator,
  Database,
  Globe,
  Layers,
  Volume2,
} from "lucide-react";
import type { ProjectPlateMeta } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectPlateProps {
  plate: ProjectPlateMeta;
  title: string;
  statusLabel?: string;
  aspect?: "landscape" | "portrait" | "square" | "wide" | "hero";
  className?: string;
}

function PortfolioVisual() {
  const allocations = [
    { name: "Equity", width: "68%", color: "bg-bottle-on-ink" },
    { name: "Mutual Fund", width: "52%", color: "bg-vermilion-on-ink" },
    { name: "Debt / Gold", width: "38%", color: "bg-paper/50" },
    { name: "Crypto", width: "22%", color: "bg-paper/25" },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between gap-2 border-b border-paper/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-bottle-on-ink" aria-hidden="true" />
          <span className="font-mono text-[10px] text-paper/80">
            Portfolio Dashboard
          </span>
        </div>
        <span className="font-mono text-[8.5px] text-paper/65">
          Simulated feed · 5s
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 items-center gap-3">
        <div className="col-span-7 space-y-2.5">
          {allocations.map((row) => (
            <div key={row.name} className="space-y-1">
              <div className="flex justify-between font-mono text-[9.5px] text-paper/65">
                <span>{row.name}</span>
                <span>Asset Class</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden bg-paper/10">
                <div
                  className={cn("h-full", row.color)}
                  style={{ width: row.width }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-md border border-paper/10 bg-paper/[0.04] p-3">
          <span className="font-mono text-[9px] text-paper/55">Risk Band</span>
          <div className="my-2.5 flex h-10 items-end gap-1.5">
            <span className="h-4 flex-1 bg-bottle-on-ink/40" />
            <span className="h-7 flex-1 bg-bottle-on-ink" />
            <span className="h-5 flex-1 bg-vermilion-on-ink/70" />
          </div>
          <div className="flex justify-between font-mono text-[8.5px] text-paper/55">
            <span>Low</span>
            <span className="text-bottle-on-ink">Med</span>
            <span>High</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] text-paper/55">
        <span className="inline-flex items-center gap-1.5">
          <Database className="h-3 w-3 text-bottle-on-ink" aria-hidden="true" />
          BCNF PostgreSQL
        </span>
        <span>CSV Export · JWT Auth</span>
      </div>
    </div>
  );
}

function AgentsVisual() {
  const agents = ["Sales", "Technical", "Billing", "Account"];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] text-paper/80">
          LangGraph State Flow
        </span>
        <span className="border border-vermilion-on-ink/40 bg-vermilion/20 px-2 py-0.5 font-mono text-[8.5px] text-vermilion-on-ink">
          GPT-4o-mini
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2.5">
        {/* Top row: Memory -> Classifier */}
        <div className="flex items-center justify-center gap-2">
          <div className="rounded-md border border-paper/15 bg-paper/[0.05] px-2.5 py-1.5 font-mono text-[9.5px] text-paper/80">
            SQLite Memory
          </div>
          <ArrowRight className="h-3 w-3 text-paper/45" aria-hidden="true" />
          <div className="rounded-md border border-vermilion-on-ink/60 bg-vermilion/25 px-2.5 py-1.5 font-mono text-[9.5px] font-medium text-paper">
            Intent Router
          </div>
        </div>

        {/* Middle row: Specialized agents */}
        <div className="grid grid-cols-4 gap-1.5">
          {agents.map((agent, i) => (
            <div
              key={agent}
              className={cn(
                "rounded-md border px-1.5 py-2 text-center font-mono text-[9px]",
                i === 2
                  ? "border-bottle-on-ink/50 bg-bottle-on-ink/10 text-bottle-on-ink"
                  : "border-paper/12 bg-paper/[0.04] text-paper/70"
              )}
            >
              {agent}
            </div>
          ))}
        </div>

        {/* Bottom row: HITL -> Supervisor RAG */}
        <div className="flex items-center justify-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-md border border-bottle-on-ink/50 bg-bottle-on-ink/10 px-2.5 py-1.5 font-mono text-[9px] text-bottle-on-ink">
            Human Approval
          </div>
          <ArrowRight className="h-3 w-3 text-paper/45" aria-hidden="true" />
          <div className="rounded-md border border-paper/20 bg-paper/[0.06] px-2.5 py-1.5 font-mono text-[9px] text-paper/90">
            FAISS RAG Supervisor
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] text-paper/55">
        <span>4 KB Docs Indexed</span>
        <span>+ Memory Recall Agent</span>
      </div>
    </div>
  );
}

function BhashaVisual() {
  const langs = [
    "English",
    "தமிழ்",
    "తెలుగు",
    "বাংলা",
    "हिन्दी",
    "ಕನ್ನಡ",
    "മലയാളം",
    "मराठी",
    "ગુજરાતી",
    "ਪੰਜਾਬੀ",
    "ଓଡ଼ିଆ",
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-paper/85">
          <Globe className="h-3 w-3 text-bottle-on-ink" aria-hidden="true" />
          RuralSafe Interface · 11 languages
        </span>
        <span className="inline-flex items-center gap-1 border border-paper/20 px-2 py-0.5 font-mono text-[8.5px] text-paper/70">
          <Volume2 className="h-2.5 w-2.5" aria-hidden="true" />
          Speech API
        </span>
      </div>

      <div className="flex flex-1 flex-wrap content-center items-center justify-center gap-1.5 py-1">
        {langs.map((lang, idx) => (
          <span
            key={lang}
            className={cn(
              "rounded-md border px-2 py-1 text-center text-[11px] font-medium leading-none sm:text-xs",
              idx === 4
                ? "border-vermilion-on-ink/60 bg-vermilion/20 text-paper"
                : "border-paper/12 bg-paper/[0.04] text-paper/80"
            )}
          >
            {lang}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-md border border-bottle-on-ink/35 bg-bottle-on-ink/10 px-2.5 py-1.5 font-mono text-[9px] text-bottle-on-ink">
        <span className="inline-flex items-center gap-1.5">
          NumericGuard Check
        </span>
        <span className="font-mono text-[8.5px] text-paper/65">
          Mock translation
        </span>
      </div>
    </div>
  );
}

function SentimentVisual() {
  const routes = [
    {
      intent: "Complaint",
      action: "Escalate Agent",
      tone: "text-vermilion-on-ink border-vermilion-on-ink/45 bg-vermilion/15",
    },
    {
      intent: "Request",
      action: "Operations Team",
      tone: "text-bottle-on-ink border-bottle-on-ink/45 bg-bottle-on-ink/10",
    },
    {
      intent: "Inquiry",
      action: "Automated FAQ",
      tone: "text-paper/85 border-paper/25 bg-paper/[0.06]",
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] text-paper/85">POST /analyze</span>
        <span className="font-mono text-[9px] text-paper/55">
          Flask · scikit-learn
        </span>
      </div>

      <div className="space-y-2">
        {routes.map((r) => (
          <div
            key={r.intent}
            className="flex items-center justify-between gap-2 rounded-md border border-paper/10 bg-paper/[0.04] px-3 py-2"
          >
            <span
              className={cn(
                "border px-2 py-0.5 font-mono text-[9px]",
                r.tone
              )}
            >
              {r.intent}
            </span>
            <ArrowRight className="h-3 w-3 text-paper/35" aria-hidden="true" />
            <span className="font-mono text-[10px] text-paper/80">
              {r.action}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] text-paper/55">
        <span>TF-IDF (10k) + LogReg</span>
        <span>Trained on IMDB</span>
      </div>
    </div>
  );
}

function DataScienceVisual() {
  const stats = [
    { label: "EV Forecast", value: "R² 0.89", bar: "89%", color: "bg-bottle-on-ink" },
    { label: "CIFAR-10 CNN", value: "~72%", bar: "72%", color: "bg-vermilion-on-ink" },
    { label: "CIFAR-10 ANN", value: "~42%", bar: "42%", color: "bg-paper/45" },
    { label: "MNIST MSE Drop", value: "~89%", bar: "89%", color: "bg-paper/25" },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] text-paper/85">
          Notebook Benchmarks
        </span>
        <span className="font-mono text-[8.5px] text-paper/65">
          Experimental · Smart Grid capstone
        </span>
      </div>

      <div className="space-y-2.5">
        {stats.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[9.5px]">
              <span className="text-paper/70">{item.label}</span>
              <span className="text-paper tabular-nums">{item.value}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden bg-paper/10">
              <div
                className={cn("h-full", item.color)}
                style={{ width: item.bar }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] text-paper/55">
        <span>London Smart Meters</span>
        <span>27-Section Pipeline</span>
      </div>
    </div>
  );
}

function UniShareVisual() {
  const views = ["Browse", "Listing", "Create", "Dashboard"];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-paper/85">
          <Layers className="h-3 w-3 text-bottle-on-ink" aria-hidden="true" />
          UniShare SPA
        </span>
        <span className="font-mono text-[9px] text-paper/55">React + TS</span>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-2">
        {views.map((view, idx) => (
          <div
            key={view}
            className="flex flex-col justify-between rounded-md border border-paper/12 bg-paper/[0.04] p-3"
          >
            <span className="font-mono text-[9px] text-paper/45">
              0{idx + 1}
            </span>
            <span className="font-display text-xl leading-none text-paper">
              {view}
            </span>
            <span className="mt-1 h-1 w-8 bg-vermilion-on-ink/70" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] text-paper/55">
        <span>Route Guards Included</span>
        <span>Mock-data frontend</span>
      </div>
    </div>
  );
}

function CollegeVisual() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-lg border border-paper/10 bg-paper/[0.03] p-3.5 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] text-paper/85">
          LangChain Tool Loop
        </span>
        <span className="font-mono text-[9px] text-vermilion-on-ink">
          Tool Calling
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3">
        <div className="rounded-md border border-paper/15 bg-paper/[0.06] px-4 py-2 font-mono text-[10px] text-paper/85">
          Campus Query
        </div>
        <div className="h-3 w-px bg-vermilion-on-ink/60" />
        <div className="flex items-center gap-2.5">
          <div className="rounded-md border border-vermilion-on-ink/60 bg-vermilion/25 px-3.5 py-2 font-mono text-[10px] text-paper">
            LangChain Agent
          </div>
          <ArrowRight
            className="h-3 w-3 text-bottle-on-ink"
            aria-hidden="true"
          />
          <div className="inline-flex items-center gap-1.5 rounded-md border border-bottle-on-ink/50 bg-bottle-on-ink/10 px-3 py-2 font-mono text-[10px] text-bottle-on-ink">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Calculator
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] text-paper/55">
        <span>Tool-Augmented Q&amp;A</span>
        <span>Private / No Repo</span>
      </div>
    </div>
  );
}

export function ProjectPlate({
  plate,
  title,
  statusLabel,
  aspect = "landscape",
  className,
}: ProjectPlateProps) {
  const toneBorder =
    plate.tone === "bottle"
      ? "hover:border-bottle-on-ink/50"
      : plate.tone === "ink"
        ? "hover:border-paper/40"
        : "hover:border-vermilion-on-ink/60";

  const toneCode =
    plate.tone === "bottle"
      ? "text-bottle-on-ink"
      : plate.tone === "ink"
        ? "text-paper"
        : "text-vermilion-on-ink";

  const backdropColor =
    plate.tone === "bottle"
      ? "bg-[#17221d]"
      : plate.tone === "ink"
        ? "bg-[#1d1b17]"
        : "bg-[#221915]";

  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-lg border border-paper/10 p-4 text-paper transition-colors duration-300 sm:p-5",
        backdropColor,
        toneBorder,
        aspect === "landscape" && "aspect-[16/11]",
        aspect === "hero" && "aspect-[16/10]",
        aspect === "portrait" && "aspect-[4/5]",
        aspect === "square" && "aspect-square",
        aspect === "wide" && "min-h-[360px] sm:aspect-[16/9] sm:min-h-0",
        className
      )}
    >
      <div className="relative z-10 mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className={cn("font-mono text-[10.5px] font-medium", toneCode)}>
            {plate.code}
          </span>
          <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
          <span className="font-mono text-[10px] text-paper/65">
            {plate.subtitle}
          </span>
        </div>
        {statusLabel && (
          <span className="border border-paper/20 px-2 py-0.5 font-mono text-[8.5px] text-paper/80">
            {statusLabel}
          </span>
        )}
      </div>

      <div className="relative z-10 min-h-0 flex-1">
        {plate.motif === "portfolio" && <PortfolioVisual />}
        {plate.motif === "agents" && <AgentsVisual />}
        {plate.motif === "bhasha" && <BhashaVisual />}
        {plate.motif === "sentiment" && <SentimentVisual />}
        {plate.motif === "datascience" && <DataScienceVisual />}
        {plate.motif === "unishare" && <UniShareVisual />}
        {plate.motif === "college" && <CollegeVisual />}
      </div>

      <div className="relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="font-display text-xl leading-tight text-paper sm:text-2xl">
          {title}
        </p>
        <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[9px] text-paper/55">
          {plate.annotations.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
