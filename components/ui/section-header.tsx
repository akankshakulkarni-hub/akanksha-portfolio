import { cn } from "@/lib/utils";
import { Divider } from "@/components/ui/divider";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  aside,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("space-y-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-mono-label flex items-center gap-3 text-fg-subtle">
          <span className="text-accent tabular-nums">{index}</span>
          <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
          <span>{label}</span>
        </p>
        {aside && (
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
            {aside}
          </div>
        )}
      </div>
      <Divider />
      <h2 className="text-display-section max-w-4xl text-fg">{title}</h2>
    </div>
  );
}
