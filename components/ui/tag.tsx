import * as React from "react";
import { cn } from "@/lib/utils";

type TagVariant = "default" | "accent" | "subtle" | "vermilion" | "bottle" | "ink" | "coral" | "lime";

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
        "inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-mono text-[11.5px] font-medium leading-none whitespace-nowrap",
        variant === "default" && "border-border bg-surface text-fg-muted",
        (variant === "accent" || variant === "vermilion" || variant === "coral") &&
          "border-coral/40 bg-coral-soft text-coral-ink",
        (variant === "bottle" || variant === "lime") &&
          "border-ink/20 bg-lime text-ink",
        variant === "ink" && "border-border-strong bg-surface text-ivory",
        variant === "subtle" && "border-border text-fg-subtle",
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            (variant === "accent" || variant === "vermilion" || variant === "coral") && "bg-coral",
            (variant === "bottle" || variant === "lime") && "bg-ink",
            variant === "ink" && "bg-lime",
            (variant === "default" || variant === "subtle") && "bg-fg-subtle"
          )}
        />
      )}
      {children}
    </span>
  );
}
