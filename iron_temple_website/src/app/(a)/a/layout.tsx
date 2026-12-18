import type { Metadata, Viewport } from "next";
import { Oswald, Cinzel, Inter, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/content";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import Effects from "@/components/Effects";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Alive from "@/components/Alive";
import DesignSwitch from "@/components/DesignSwitch";
import { SITE_URL } from "@/lib/seo";
import { INTRO_BOOT } from "@/lib/intro";

// Headlines: tall condensed caps, like stamped steel.
const display = Oswald({ variable: "--ff-display", subsets: ["latin"], weight: ["500", "700"], display: "swap" });
// Inscriptions: Roman numerals, temple names, the crest wordmark.
const inscr = Cinzel({ variable: "--ff-inscr", subsets: ["latin"], weight: ["600", "800"], display: "swap" });
// Body.
const body = Inter({ variable: "--ff-body", subsets: ["latin"], display: "swap" });
// Micro-labels, chips, timetable and calculator readouts.
const mono = JetBrains_Mono({ variable: "--ff-mono", subsets: ["latin"], weight: ["500", "700"], display: "swap" });

const title = `${site.name}, Dehradun | Gym in Dalanwala & Sahastradhara Road`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: site.metaDescription,
  alternates: { canonical: "/a/" },
  keywords: [
    "The Iron Temple Dehradun",
    "gym in Dalanwala Dehradun",
    "gym on Balbir Road Dehradun",
    "gym on Sahastradhara Road Dehradun",
    "Founding member gym Dehradun",
    "HYROX Dehradun",
    "personal trainer Dehradun",
    "Zumba Dehradun",
    "yoga Dehradun",
  ],
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name}, Dehradun | ${site.tagline}`,
    description: site.metaDescription,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "The strength floor at The Iron Temple, Dalanwala, Dehradun." }],
  },
  twitter: { card: "summary_large_image", title: `${site.name}, Dehradun`, description: site.metaDescription, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/a">) {
  return (
    <html lang="en" className={`${display.variable} ${inscr.variable} ${body.variable} ${mono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Before first paint: enable reveal styles (JS on) and decide whether the gate intro plays (lib/intro.ts) */}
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
        <FloatingWhatsApp />
        <Intro />
        <Cursor />
        <Alive />
        <DesignSwitch current="a" />
      </body>
    </html>
  );
}
