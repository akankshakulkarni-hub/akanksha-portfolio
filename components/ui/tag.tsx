import * as React from "react";
import { cn } from "@/lib/utils";

type TagVariant =
  | "default"
  | "accent"
  | "subtle"
  | "cobalt"
  | "citrus"
  | "coral";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  dot?: boolean;
}

export function Tag({
  variant = "default",
  dot = false,
  className,
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.11em] whitespace-nowrap",
        variant === "default" && "border-border bg-surface/60 text-fg-muted",
        (variant === "accent" || variant === "cobalt") &&
          "border-cobalt/40 bg-cobalt-soft text-cobalt-bright dark:text-cobalt-bright",
        variant === "citrus" &&
          "border-citrus/50 bg-citrus-soft text-fg dark:text-citrus",
        variant === "coral" &&
          "border-coral/45 bg-coral-soft text-coral",
        variant === "subtle" && "border-border/75 text-fg-subtle",
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            (variant === "accent" || variant === "cobalt") && "bg-cobalt",
            variant === "citrus" && "bg-citrus",
            variant === "coral" && "bg-coral",
            (variant === "default" || variant === "subtle") && "bg-fg-subtle"
          )}
        />
      )}
      {children}
    </span>
  );
}
