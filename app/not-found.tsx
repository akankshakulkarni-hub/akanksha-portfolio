import { Container } from "@/components/layout/container";
import { EditorialLink } from "@/components/ui/editorial-link";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center py-28">
      <Container className="space-y-6">
        <p className="text-mono-label text-accent">404 / Index Missing</p>
        <h1 className="text-display-hero max-w-[14ch] text-fg">
          This page isn&apos;t in the <em className="italic text-fg-muted">edition</em>.
        </h1>
        <p className="max-w-[46ch] text-base leading-relaxed text-fg-muted">
          The link you followed may have moved or is not documented yet. Return
          to the homepage or browse the work index.
        </p>
        <div className="flex flex-wrap gap-3 pt-4">
          <EditorialLink href="/" variant="button">
            Return Home
          </EditorialLink>
          <EditorialLink href="/work" variant="ghost">
            View Work
          </EditorialLink>
        </div>
      </Container>
    </section>
  );
}
