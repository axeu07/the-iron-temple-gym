import type { Metadata, Viewport } from "next";
import { Anton, Manrope, Noto_Serif_Devanagari, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/ik/content";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import SmoothScroll from "@/components/ik/SmoothScroll";
import Cursor from "@/components/ik/Cursor";
import CircleProgress from "@/components/ik/CircleProgress";
import Nav from "@/components/ik/Nav";
import Intro from "@/components/ik/Intro";
import Effects from "@/components/ik/Effects";
import FloatingWhatsApp from "@/components/ik/FloatingWhatsApp";
import DesignSwitch from "@/components/DesignSwitch";
import { SITE_URL } from "@/lib/ik/seo";
import { INTRO_BOOT } from "@/lib/ik/intro";

// Headlines: condensed caps.
const display = Anton({ variable: "--ff-display", subsets: ["latin"], weight: "400", display: "swap" });
// Body.
const body = Manrope({ variable: "--ff-body", subsets: ["latin"], display: "swap" });
// Hindi accents only (always beside English).
const hi = Noto_Serif_Devanagari({ variable: "--ff-jp", subsets: ["devanagari"], weight: ["400", "700"], display: "swap", preload: false });
// Micro-labels, chips and the timetable.
const mono = JetBrains_Mono({ variable: "--ff-mono", subsets: ["latin"], weight: ["500", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${site.name}, Dehradun | ${site.tagline} · Option 2`,
  description: site.metaDescription,
  alternates: { canonical: "/b/" },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name}, Dehradun | ${site.tagline}`,
    description: site.metaDescription,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "The strength floor at The Iron Temple, Dalanwala, Dehradun." }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/b">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${hi.variable} ${mono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Before first paint: enable reveal styles (JS on) and decide whether the crest intro plays (lib/ik/intro.ts) */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js");${INTRO_BOOT}` }} />
      </head>
      <body className="min-h-full" suppressHydrationWarning>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <Nav />
        {children}
        <Effects />
        <CircleProgress />
        <FloatingWhatsApp />
        <Intro />
        <Cursor />
        <DesignSwitch current="b" />
      </body>
    </html>
  );
}
