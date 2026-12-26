"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Container } from "@/components/layout/container";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { SITE_META } from "@/data/site";
import { EDITORIAL_SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Education", href: "/education" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHomeTop = pathname === "/" && !scrolled;
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b text-ivory transition-[background-color,border-color,backdrop-filter] duration-300",
          isHomeTop
            ? "border-transparent bg-obsidian/70 backdrop-blur-sm"
            : "border-ivory/10 bg-obsidian/92 backdrop-blur-md"
        )}
      >
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${SITE_META.name} — Home`}
            className="group flex shrink-0 items-center gap-2.5 text-ivory transition-colors hover:text-terracotta"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-terracotta transition-transform duration-200 group-hover:scale-125"
            />
            <span className="whitespace-nowrap font-display text-[1.02rem] font-bold tracking-[-0.02em]">
              {SITE_META.name}
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/projects"
                  ? pathname.startsWith("/projects") ||
                    pathname.startsWith("/work")
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1.5 text-[14px] font-medium transition-colors",
                    isActive
                      ? "text-ivory"
                      : "text-ivory/68 hover:text-ivory"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={EDITORIAL_SPRING}
                      className="absolute inset-x-0 -bottom-1 h-[2px] bg-terracotta"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={cn(
                "hidden items-center gap-1.5 rounded-[var(--radius-control)] px-4 py-2 font-mono text-[12px] font-medium transition-colors md:inline-flex",
                pathname.startsWith("/contact")
                  ? "bg-teal text-ink"
                  : "bg-terracotta text-ink hover:bg-teal"
              )}
            >
              <span>Contact</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-ivory/25 text-ivory transition-colors hover:border-terracotta hover:text-terracotta md:hidden"
            >
              <Menu aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
