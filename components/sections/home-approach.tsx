import { Container } from "@/components/layout/container";

const NOTES = [
  {
    index: "01",
    accent: "text-coral-ink",
    title: "Build the workflow",
    body: "Agentic routing, retrieval, memory and human review gates; full-stack tools with clear data models and readable interfaces.",
  },
  {
    index: "02",
    accent: "text-lime",
    title: "Check the baseline",
    body: "Compare models against simpler references, test edge cases, and label simulated feeds or notebook results honestly.",
  },
  {
    index: "03",
    accent: "text-cobalt",
    title: "Document the scope",
    body: "Every project states its stack, repository status and known limits so the work can be inspected directly.",
  },
] as const;

export function HomeApproach() {
  return (
    <section
      aria-labelledby="home-approach-heading"
      className="border-b border-border bg-surface-alt py-20 text-fg sm:py-24"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-4 lg:col-span-4">
            <p className="font-mono text-xs font-medium text-teal">
              How I work
            </p>
            <h2
              id="home-approach-heading"
              className="text-display-section max-w-[18ch] text-fg"
            >
              Grounded in practice. Driven by curiosity.
            </h2>
            <p className="max-w-[38ch] text-[15px] leading-[1.72] text-fg-muted">
              Clear scope, honest baselines, and software someone else can
              understand after the first run.
            </p>
          </div>

          <div className="grid border-t border-border sm:grid-cols-3 lg:col-span-8">
            {NOTES.map((note) => (
              <article
                key={note.index}
                className="flex flex-col gap-3 border-b border-border py-6 sm:border-b-0 sm:border-r sm:px-6 sm:py-7 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
              >
                <span className={`font-mono text-xs font-medium tabular-nums ${note.accent}`}>
                  {note.index}
                </span>
                <h3 className="font-display text-lg font-bold leading-tight tracking-[-0.018em] text-fg sm:text-xl">
                  {note.title}
                </h3>
                <p className="text-[14.5px] leading-[1.72] text-fg-muted">
                  {note.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
