import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppProviders } from "@/components/layout/theme-provider";
import { SiteHeader } from "@/components/navigation/site-header";
import { SITE_META } from "@/data/site";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_META.name} — ${SITE_META.role}`,
    template: `%s · ${SITE_META.name}`,
  },
  description: SITE_META.positioning,
  openGraph: {
    title: `${SITE_META.name} — ${SITE_META.role}`,
    description: SITE_META.positioning,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101522" },
    { media: "(prefers-color-scheme: light)", color: "#F4F2EA" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg font-sans antialiased overflow-x-clip">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AppProviders>
          <div
            aria-hidden="true"
            className="grain-overlay pointer-events-none fixed inset-0 z-50"
          />
          <SiteHeader />
          <main id="main-content" className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
