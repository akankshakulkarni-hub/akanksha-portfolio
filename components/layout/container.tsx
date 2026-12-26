import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

export function Container({
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
"mx-auto w-full px-[var(--gutter)]",
        size ==="narrow" && "max-w-[960px]",
        size ==="default" && "max-w-[var(--container-max)]",
        size ==="wide" && "max-w-[1560px]",
        className
      )}
      {...props}
    />
  );
}
