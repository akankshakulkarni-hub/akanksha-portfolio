import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Database,
  Globe,
  Layers,
  ShieldCheck,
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
    { name: "Equity", width: "68%", color: "bg-citrus" },
    { name: "Mutual Fund", width: "52%", color: "bg-cobalt-bright" },
    { name: "Debt / Gold", width: "38%", color: "bg-paper/60" },
    { name: "Crypto", width: "22%", color: "bg-coral" },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#0b101b] p-4 text-paper">
      <div className="flex items-center justify-between gap-2 border-b border-paper/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-citrus" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/80">
            Portfolio Dashboard
          </span>
        </div>
        <span className="rounded-full border border-coral/40 bg-coral/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-coral">
          Simulated Feed · 5s
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 items-center gap-3">
        <div className="col-span-7 space-y-2.5">
          {allocations.map((row) => (
            <div key={row.name} className="space-y-1">
              <div className="flex justify-between font-mono text-[9.5px] uppercase tracking-[0.08em] text-paper/65">
                <span>{row.name}</span>
                <span>Asset Class</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper/10">
                <div className={cn("h-full rounded-full", row.color)} style={{ width: row.width }} />
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-paper/10 bg-paper/[0.04] p-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-paper/55">
            Risk Band
          </span>
          <div className="my-2.5 flex items-end gap-1.5 h-10">
            <span className="h-4 flex-1 rounded-sm bg-citrus/50" />
            <span className="h-7 flex-1 rounded-sm bg-citrus" />
            <span className="h-5 flex-1 rounded-sm bg-coral/60" />
          </div>
          <div className="flex justify-between font-mono text-[8.5px] uppercase text-paper/55">
            <span>Low</span>
            <span className="text-citrus">Med</span>
            <span>High</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-paper/55">
        <span className="inline-flex items-center gap-1.5">
          <Database className="h-3 w-3 text-citrus" aria-hidden="true" />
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
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#0d1222] p-4 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/80">
          LangGraph State Flow
        </span>
        <span className="rounded-full bg-cobalt/25 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#a5b0ff]">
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
          <div className="rounded-md border border-cobalt/60 bg-cobalt/25 px-2.5 py-1.5 font-mono text-[9.5px] font-medium text-paper">
            Intent Router
          </div>
        </div>

        {/* Middle row: Specialized agents */}
        <div className="grid grid-cols-4 gap-1.5">
          {agents.map((agent, i) => (
            <div
              key={agent}
              className={cn(
                "rounded-md border px-1.5 py-2 text-center font-mono text-[9px] uppercase tracking-[0.06em]",
                i === 2
                  ? "border-citrus/60 bg-citrus/15 text-citrus"
                  : "border-paper/12 bg-paper/[0.04] text-paper/70"
              )}
            >
              {agent}
            </div>
          ))}
        </div>

        {/* Bottom row: HITL -> Supervisor RAG */}
        <div className="flex items-center justify-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-md border border-coral/55 bg-coral/15 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-coral">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            Human Approval
          </div>
          <ArrowRight className="h-3 w-3 text-paper/45" aria-hidden="true" />
          <div className="rounded-md border border-citrus/50 bg-paper/[0.06] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-paper/90">
            FAISS RAG Supervisor
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.1em] text-paper/55">
        <span>4 KB Docs Indexed</span>
        <span>+ Memory Recall Agent</span>
      </div>
    </div>
  );
}

function BhashaVisual() {
  const langs = [
    { native: "தமிழ்", en: "Tamil" },
    { native: "తెలుగు", en: "Telugu" },
    { native: "বাংলা", en: "Bengali" },
    { native: "हिन्दी", en: "Hindi" },
    { native: "ಕನ್ನಡ", en: "Kannada" },
    { native: "മലയാളം", en: "Malayalam" },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#131826] p-4 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/85">
          <Globe className="h-3 w-3 text-coral" aria-hidden="true" />
          RuralSafe Interface
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-coral/15 px-2 py-0.5 font-mono text-[9px] uppercase text-coral">
          <Volume2 className="h-2.5 w-2.5" aria-hidden="true" />
          Speech API
        </span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-2 py-1">
        {langs.map((l, idx) => (
          <div
            key={l.en}
            className={cn(
              "flex flex-col items-center justify-center rounded-lg border p-2 text-center",
              idx === 3
                ? "border-coral/60 bg-coral/15 text-paper"
                : "border-paper/12 bg-paper/[0.04] text-paper/80"
            )}
          >
            <span className="text-sm font-semibold leading-none">{l.native}</span>
            <span className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.08em] text-paper/55">
              {l.en}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-md border border-citrus/35 bg-citrus/10 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.09em] text-citrus">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          NumericGuard Check
        </span>
        <span className="text-paper/70">Mock Translation</span>
      </div>
    </div>
  );
}

function SentimentVisual() {
  const routes = [
    { intent: "Complaint", action: "Escalate Agent", tone: "text-coral border-coral/40 bg-coral/10" },
    { intent: "Request", action: "Operations Team", tone: "text-citrus border-citrus/40 bg-citrus/10" },
    { intent: "Inquiry", action: "Automated FAQ", tone: "text-[#a5b0ff] border-cobalt/45 bg-cobalt/15" },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#0e1425] p-4 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/85">
          POST /analyze
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/55">
          Flask · scikit-learn
        </span>
      </div>

      <div className="space-y-2">
        {routes.map((r) => (
          <div
            key={r.intent}
            className="flex items-center justify-between gap-2 rounded-lg border border-paper/10 bg-paper/[0.04] px-3 py-2"
          >
            <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em]", r.tone)}>
              {r.intent}
            </span>
            <ArrowRight className="h-3 w-3 text-paper/35" aria-hidden="true" />
            <span className="font-mono text-[10px] text-paper/80">{r.action}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.09em] text-paper/55">
        <span>TF-IDF (10k) + LogReg</span>
        <span>Trained on IMDB</span>
      </div>
    </div>
  );
}

function DataScienceVisual() {
  const stats = [
    { label: "EV Forecast", value: "R² 0.89", bar: "89%", color: "bg-citrus" },
    { label: "CIFAR-10 CNN", value: "~72%", bar: "72%", color: "bg-cobalt-bright" },
    { label: "CIFAR-10 ANN", value: "~42%", bar: "42%", color: "bg-paper/45" },
    { label: "MNIST MSE Drop", value: "~89%", bar: "89%", color: "bg-coral" },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#0b111e] p-4 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/85">
          Notebook Benchmarks
        </span>
        <span className="rounded-full bg-citrus/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-citrus">
          Smart Grid Capstone
        </span>
      </div>

      <div className="space-y-2.5">
        {stats.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.08em]">
              <span className="text-paper/70">{item.label}</span>
              <span className="text-paper tabular-nums">{item.value}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper/10">
              <div
                className={cn("h-full rounded-full", item.color)}
                style={{ width: item.bar }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.09em] text-paper/55">
        <span>London Smart Meters</span>
        <span>27-Section Pipeline</span>
      </div>
    </div>
  );
}

function UniShareVisual() {
  const views = ["Browse", "Listing", "Create", "Dashboard"];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#14192a] p-4 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/85">
          <Layers className="h-3 w-3 text-coral" aria-hidden="true" />
          UniShare SPA
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/55">
          React + TS
        </span>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-2">
        {views.map((view, idx) => (
          <div
            key={view}
            className="flex flex-col justify-between rounded-lg border border-paper/12 bg-paper/[0.04] p-3"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-paper/45">
              0{idx + 1}
            </span>
            <span className="font-editorial text-xl leading-none text-paper">
              {view}
            </span>
            <span className="mt-1 h-1 w-8 rounded-full bg-coral/70" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.09em] text-paper/55">
        <span>Route Guards Included</span>
        <span>Mock Data Frontend</span>
      </div>
    </div>
  );
}

function CollegeVisual() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-xl border border-paper/12 bg-[#0f162a] p-4 text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/85">
          LangChain Tool Loop
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[#a5b0ff]">
          Tool Calling
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center gap-3">
        <div className="rounded-lg border border-paper/15 bg-paper/[0.06] px-4 py-2 font-mono text-[10px] text-paper/85">
          Student Query
        </div>
        <div className="h-3 w-px bg-cobalt/60" />
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg border border-cobalt/60 bg-cobalt/25 px-3.5 py-2 font-mono text-[10px] text-paper">
            LangChain Agent
          </div>
          <ArrowRight className="h-3 w-3 text-citrus" aria-hidden="true" />
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-citrus/50 bg-citrus/15 px-3 py-2 font-mono text-[10px] text-citrus">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Calculator
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-paper/10 pt-2.5 font-mono text-[9px] uppercase tracking-[0.09em] text-paper/55">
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
    plate.tone === "citrus"
      ? "hover:border-citrus/50"
      : plate.tone === "coral"
        ? "hover:border-coral/50"
        : "hover:border-cobalt/60";

  const toneCode =
    plate.tone === "citrus"
      ? "text-citrus"
      : plate.tone === "coral"
        ? "text-coral"
        : "text-cobalt-bright";

  const backdropColor =
    plate.tone === "citrus"
      ? "bg-[#1a2433]"
      : plate.tone === "coral"
        ? "bg-[#221d2d]"
        : "bg-[#151e36]";

  return (
    <div
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-border p-4 transition-colors duration-300 sm:p-5",
        backdropColor,
        toneBorder,
        aspect === "landscape" && "aspect-[16/11]",
        aspect === "hero" && "aspect-[16/10]",
        aspect === "portrait" && "aspect-[4/5]",
        aspect === "square" && "aspect-square",
        aspect === "wide" && "aspect-[16/9]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="dot-grid-light pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="relative z-10 mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "font-mono text-[10.5px] font-medium uppercase tracking-[0.15em]",
              toneCode
            )}
          >
            {plate.code}
          </span>
          <span className="h-3 w-px bg-paper/20" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-paper/65">
            {plate.subtitle}
          </span>
        </div>
        {statusLabel && (
          <span className="rounded-full border border-paper/20 bg-paper/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-paper/85">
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
        <p className="font-editorial text-xl leading-none text-paper sm:text-2xl">
          {title}
        </p>
        <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-paper/55">
          {plate.annotations.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
