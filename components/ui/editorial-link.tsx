import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "inline" | "button" | "coral" | "lime" | "ghost" | "on-ink";
  icon?: "arrow" | "external" | "none";
  external?: boolean;
  onClick?: () => void;
}

export function EditorialLink({
  href,
  children,
  className,
  variant = "inline",
  icon = "arrow",
  external = false,
  onClick,
}: EditorialLinkProps) {
  const iconNode =
    icon === "external" ? (
      <ArrowUpRight
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    ) : icon === "arrow" ? (
      <ArrowRight
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      />
    ) : null;

  const classes = cn(
    "group relative inline-flex items-center gap-2 font-mono text-[13px] font-medium leading-none transition-colors duration-200",
    variant === "inline" &&
      "pb-1 text-fg hover:text-coral-ink after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-border-strong after:transition-colors after:duration-200 hover:after:bg-coral",
    (variant === "button" || variant === "coral") &&
      "rounded-[var(--radius-control)] border border-coral bg-coral px-5 py-3 text-ink hover:border-lime hover:bg-lime",
    variant === "lime" &&
      "rounded-[var(--radius-control)] border border-lime bg-lime px-5 py-3 text-ink hover:border-coral hover:bg-coral",
    variant === "ghost" &&
      "rounded-[var(--radius-control)] border border-border-strong bg-transparent px-5 py-3 text-fg hover:border-ivory/70 hover:bg-surface",
    variant === "on-ink" &&
      "rounded-[var(--radius-control)] border border-ivory/30 bg-transparent px-5 py-3 text-ivory hover:border-lime hover:text-lime",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        <span>{children}</span>
        {iconNode}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      <span>{children}</span>
      {iconNode}
    </Link>
  );
}
