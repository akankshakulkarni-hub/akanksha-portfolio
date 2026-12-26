"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

type CopyStatus = "idle" | "copied" | "failed";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  className?: string;
}

export function CopyEmailButton({
  email,
  label = "Copy email address",
  className,
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyToClipboard(email);
    setStatus(ok ? "copied" : "failed");
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2400);
  };

  const message =
    status === "copied"
      ? "Email address copied to clipboard"
      : status === "failed"
        ? `Copy failed — the address is ${email}`
        : label;

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-control)] px-4 py-2.5 font-mono text-[13px] font-medium leading-none transition-colors",
        status === "failed"
          ? "bg-ivory text-ink"
          : "bg-coral text-ink hover:bg-lime",
        className
      )}
    >
      {status === "copied" ? (
        <Check aria-hidden="true" className="h-3.5 w-3.5" />
      ) : (
        <Copy aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span>{status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : label}</span>
      <span role="status" aria-live="polite" className="sr-only">
        {message}
      </span>
    </button>
  );
}
