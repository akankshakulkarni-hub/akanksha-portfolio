"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { Container } from "@/components/layout/container";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { ScrollProgress } from "@/components/navigation/scroll-progress";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { PROJECTS } from "@/data/projects";
import { SITE_META } from "@/data/site";
import { EDITORIAL_EASE, EDITORIAL_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const QUICK_WORK_LINKS = PROJECTS.slice(0, 4);

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work", hasMenu: true },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWorkOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setWorkOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const openWorkMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setWorkOpen(true);
  };

  const scheduleCloseWorkMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setWorkOpen(false), 140);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-all duration-300",
          scrolled
            ? "border-border bg-bg/92 backdrop-blur-md"
            : "border-border/50 bg-bg/80 backdrop-blur-sm"
        )}
      >
        <Container className="flex h-[74px] items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            aria-label={`${SITE_META.name} — Home`}
            className="group flex shrink-0 items-center gap-3 text-fg"
          >
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt font-mono text-[11px] font-semibold tracking-[0.06em] text-paper transition-transform duration-300 group-hover:scale-105">
              {SITE_META.monogram}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-citrus"
              />
            </span>
            <div className="hidden flex-col sm:flex">
              <span className="font-sans text-[13.5px] font-semibold leading-tight tracking-[-0.015em] text-fg">
                {SITE_META.name}
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-fg-subtle">
                AI · Software · Product
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasMenu) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={openWorkMenu}
                    onMouseLeave={scheduleCloseWorkMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={workOpen}
                      aria-haspopup="menu"
                      onClick={() => setWorkOpen((prev) => !prev)}
                      className={cn(
                        "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
                        isActive || workOpen
                          ? "text-fg"
                          : "text-fg-muted hover:text-fg"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={EDITORIAL_SPRING}
                          className="absolute inset-0 rounded-full bg-surface-alt border border-border-strong"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "relative z-10 h-3.5 w-3.5 transition-transform duration-200",
                          workOpen && "rotate-180 text-cobalt"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {workOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                          className="absolute left-1/2 top-full z-50 mt-3 w-[560px] -translate-x-1/2 overflow-hidden rounded-2xl border border-border-strong bg-surface p-3 shadow-2xl shadow-black/25"
                        >
                          <div className="grid grid-cols-12 gap-2">
                            <div className="col-span-7 space-y-1 p-2">
                              <p className="text-mono-label px-2 pb-2 text-fg-subtle">
                                Selected Case Studies
                              </p>
                              {QUICK_WORK_LINKS.map((proj) => (
                                <Link
                                  key={proj.slug}
                                  href={`/work/${proj.slug}`}
                                  role="menuitem"
                                  onClick={() => setWorkOpen(false)}
                                  className="group flex items-start justify-between gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-surface-hover"
                                >
                                  <div className="space-y-0.5">
                                    <p className="text-[13px] font-medium leading-snug text-fg group-hover:text-cobalt-bright">
                                      {proj.shortTitle}
                                    </p>
                                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-fg-subtle">
                                      {proj.categoryLabel}
                                    </p>
                                  </div>
                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-citrus"
                                  />
                                </Link>
                              ))}
                            </div>

                            <div className="col-span-5 flex flex-col justify-between rounded-xl bg-midnight p-4 text-paper">
                              <div className="space-y-2">
                                <span className="inline-block rounded-full bg-citrus/15 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-citrus">
                                  Project Explorer
                                </span>
                                <p className="font-editorial text-2xl leading-[1.08]">
                                  Filter all {PROJECTS.length} documented builds.
                                </p>
                                <p className="text-xs leading-relaxed text-paper/70">
                                  AI &amp; Agents, Full-Stack systems, Data
                                  Science notebooks, and prototypes.
                                </p>
                              </div>
                              <Link
                                href="/work"
                                role="menuitem"
                                onClick={() => setWorkOpen(false)}
                                className="group mt-4 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-citrus"
                              >
                                <span>Explore all work</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
                    isActive
                      ? "text-fg"
                      : "text-fg-muted hover:text-fg"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={EDITORIAL_SPRING}
                      className="absolute inset-0 rounded-full border border-border-strong bg-surface-alt"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2">
            <a
              href={SITE_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-cobalt hover:bg-cobalt-soft hover:text-fg sm:inline-flex"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_META.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-cobalt hover:bg-cobalt-soft hover:text-fg sm:inline-flex"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>

            <ThemeToggle className="rounded-full" />

            <Link
              href="/contact"
              className="group hidden items-center gap-1.5 rounded-full bg-citrus px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-midnight transition-all hover:bg-fg hover:text-bg dark:hover:bg-paper md:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-fg transition-colors hover:border-cobalt hover:text-cobalt lg:hidden"
            >
              <Menu aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </Container>
        <ScrollProgress />
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
