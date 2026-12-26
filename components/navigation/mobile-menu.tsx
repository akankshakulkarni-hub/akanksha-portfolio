"use client";

import { useEffect, useRef } from "react";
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

const ITEMS = [
  { index: "00", label: "Home", href: "/" },
  { index: "01", label: "About", href: "/about" },
  { index: "02", label: "Education", href: "/education" },
  { index: "03", label: "Projects", href: "/projects" },
  { index: "04", label: "Experience", href: "/experience" },
];

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-ink px-[var(--gutter)] pb-8 pt-4 text-ivory"
        >
          <div className="flex h-[var(--header-height)] items-center justify-between border-b border-ivory/15">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2 font-display text-base font-bold text-ivory"
            >
              <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden="true" />
              {SITE_META.name}
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-ivory/25 text-ivory transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <X aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-auto py-8">
            <ul className="divide-y divide-ivory/12 border-y border-ivory/12">
              {ITEMS.map((item, i) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/projects"
                      ? pathname.startsWith("/projects") ||
                        pathname.startsWith("/work")
                      : pathname.startsWith(item.href);

                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: 0.05 + i * 0.04,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "group flex items-baseline justify-between gap-4 py-4 transition-colors",
                        isActive
                          ? "text-terracotta"
                          : "text-ivory hover:text-teal"
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-ivory/45 tabular-nums">
                          {item.index}
                        </span>
                        <span className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 text-ivory/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta"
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
              className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-control)] bg-terracotta px-5 py-3 font-mono text-[12px] font-medium text-ink transition-colors hover:bg-teal"
            >
              <span>Contact</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 pt-5">
              <div className="flex items-center gap-4">
                <a
                  href={SITE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="text-ivory/75 transition-colors hover:text-teal"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={SITE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="text-ivory/75 transition-colors hover:text-teal"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  aria-label="Email"
                  className="text-ivory/75 transition-colors hover:text-terracotta"
                >
                  <Mail aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
              <span className="font-mono text-[11px] text-ivory/50">
                {SITE_META.locationNote}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
