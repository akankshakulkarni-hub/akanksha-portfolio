"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SITE_META } from "@/data/site";
import { EDITORIAL_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const allItems = [{ index: "00", label: "Home", href: "/" }, ...SITE_META.nav];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-10 pt-5 sm:px-8"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-3 text-fg"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt font-mono text-[11px] font-medium tracking-[0.08em] text-paper">
                {SITE_META.monogram}
              </span>
              <span className="font-sans text-sm font-medium text-fg">
                {SITE_META.name}
              </span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-fg transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-auto py-8">
            <ul className="divide-y divide-border border-y border-border">
              {allItems.map((item, i) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.04 + i * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex items-baseline justify-between py-5 transition-colors",
                        isActive
                          ? "text-cobalt-bright"
                          : "text-fg hover:text-cobalt"
                      )}
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs tracking-[0.14em] text-fg-subtle tabular-nums">
                          {item.index}
                        </span>
                        <span className="font-editorial text-4xl sm:text-5xl">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-citrus"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="space-y-5">
            <Link
              href="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-citrus px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-midnight"
            >
              <span>Let&apos;s Collaborate</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="flex items-center gap-3">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  aria-label="Email Akanksha"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-coral hover:text-coral"
                >
                  <Mail aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-subtle">
                {SITE_META.locationNote}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
