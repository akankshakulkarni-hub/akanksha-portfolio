import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "inline" | "button" | "cobalt" | "ghost";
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
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    ) : icon === "arrow" ? (
      <ArrowRight
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
      />
    ) : null;

  const classes = cn(
    "group relative inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.13em] transition-all duration-200",
    variant === "inline" &&
      "pb-1 text-fg hover:text-cobalt after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-border-strong after:transition-colors after:duration-300 hover:after:bg-cobalt",
    variant === "button" &&
      "rounded-full border border-transparent bg-citrus px-5 py-3 text-midnight hover:bg-fg hover:text-bg dark:bg-citrus dark:text-midnight dark:hover:bg-paper",
    variant === "cobalt" &&
      "rounded-full border border-transparent bg-cobalt px-5 py-3 text-paper hover:bg-midnight dark:hover:bg-citrus dark:hover:text-midnight",
    variant === "ghost" &&
      "rounded-full border border-border-strong px-5 py-3 text-fg hover:border-cobalt hover:bg-cobalt-soft hover:text-fg",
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
