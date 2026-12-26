import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SITE_META } from "@/data/site";

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="border-t border-ivory/12 bg-ink text-ivory">
      <Container className="py-12 sm:py-14">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[34ch] space-y-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold tracking-[-0.02em] text-ivory transition-colors hover:text-terracotta"
            >
              <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden="true" />
              {SITE_META.name}
            </Link>
            <p className="font-mono text-xs text-ivory/55">
              {SITE_META.locationNote}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-14 gap-y-2 text-sm sm:gap-x-20">
            <div className="space-y-3">
              <p className="font-mono text-xs text-ivory/50">Pages</p>
              <ul className="space-y-2">
                {[
                  { label: "About", href: "/about" },
                  { label: "Education", href: "/education" },
                  { label: "Projects", href: "/projects" },
                  { label: "Experience", href: "/experience" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ivory/80 transition-colors hover:text-teal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs text-ivory/50">Connect</p>
              <ul className="space-y-2">
                {SITE_META.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.label === "Email" ? undefined : "_blank"}
                      rel={
                        social.label === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="group inline-flex items-center gap-1 text-ivory/80 transition-colors hover:text-terracotta"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-5 font-mono text-xs text-ivory/50 sm:flex-row sm:items-center">
          <span>
            © {year} {SITE_META.name}
          </span>
          <a
            href={`mailto:${SITE_META.email}`}
            className="transition-colors hover:text-terracotta"
          >
            {SITE_META.email}
          </a>
        </div>
      </Container>
    </footer>
  );
}
