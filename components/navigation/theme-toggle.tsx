"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { MICRO_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const mounted = useIsMounted();
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = mounted ? resolvedTheme !== "light" : true;
  const nextTheme = isDark ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className={cn(
        "group relative inline-flex h-9 w-9 items-center justify-center border border-border text-fg-muted transition-colors duration-200 hover:border-border-strong hover:text-fg",
        className
      )}
    >
      <span className="sr-only">
        {mounted ? `Current theme: ${isDark ? "dark" : "light"}` : "Toggle theme"}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ opacity: 0, rotate: -24, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 24, scale: 0.8 }}
          transition={{ duration: 0.2, ease: MICRO_EASE }}
          className="inline-flex items-center justify-center"
        >
          {isDark ? (
            <Sun aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
          ) : (
            <Moon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.6} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
