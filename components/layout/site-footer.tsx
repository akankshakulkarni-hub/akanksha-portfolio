import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/layout/container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SITE_META } from "@/data/site";

export function SiteFooter() {
  const year = 2026;

  return (
    <footer className="border-t border-border bg-bg">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-5 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt font-mono text-[11px] font-semibold text-paper">
                {SITE_META.monogram}
              </span>
              <span className="font-sans text-sm font-semibold text-fg">
                {SITE_META.name}
              </span>
            </div>
            <p className="font-editorial max-w-md text-3xl leading-[1.1] text-fg sm:text-4xl">
              Building at the intersection of{" "}
              <em className="italic text-cobalt-bright">AI</em>,{" "}
              <em className="italic text-fg">software</em> and{" "}
              <em className="italic text-coral">business</em>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-cobalt hover:text-fg"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-border-strong px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:border-coral hover:text-coral"
              >
                <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:justify-items-end">
            <div className="space-y-4">
              <p className="text-mono-label text-fg-subtle">Navigation</p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/"
                    className="text-fg-muted transition-colors hover:text-cobalt-bright"
                  >
                    Home
                  </Link>
                </li>
                {SITE_META.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-fg-muted transition-colors hover:text-cobalt-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-mono-label text-fg-subtle">Direct</p>
              <ul className="space-y-2.5 text-sm">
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
                      className="group inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-citrus"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-4 sm:col-span-1">
              <p className="text-mono-label text-fg-subtle">Snapshot</p>
              <ul className="space-y-2 font-mono text-[10.5px] uppercase tracking-[0.11em] text-fg-muted">
                <li>VIT Chennai · CSE</li>
                <li>AI · Software · Product</li>
                <li>Pune / Chennai</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border pt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-subtle sm:flex-row sm:items-center">
          <span>© {year} {SITE_META.name}</span>
          <span>Designed &amp; built with Next.js · Pass 1</span>
        </div>
      </Container>
    </footer>
  );
}
