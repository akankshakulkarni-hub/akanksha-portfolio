import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Mono, Syne } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppProviders } from "@/components/layout/theme-provider";
import { SiteHeader } from "@/components/navigation/site-header";
import { SITE_META } from "@/data/site";
import "./globals.css";

const syne = Syne({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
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
  themeColor: "#0c0f14",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${geist.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-obsidian font-sans text-ivory antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AppProviders>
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
