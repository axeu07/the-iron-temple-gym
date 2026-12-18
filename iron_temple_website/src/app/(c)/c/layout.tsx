import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Zen_Kaku_Gothic_New, Geist, Geist_Mono } from "next/font/google";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
import "lenis/dist/lenis.css";
import "./fy.css";
import SmoothScroll from "@/components/SmoothScroll";
import DesignSwitch from "@/components/DesignSwitch";
import Nav from "@/components/fy/Nav";
import Quickbar from "@/components/fy/Quickbar";

// Option 3 ("Choose your path"): a light, interactive layout ported from IKIGAI Direction B, in Iron Temple red.
const display = Zen_Kaku_Gothic_New({ variable: "--f-display", subsets: ["latin"], weight: ["500", "700", "900"], display: "swap" });
const body = Geist({ variable: "--f-body", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--f-mono", subsets: ["latin"], display: "swap" });

const title = `${site.name}, Dehradun | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: site.metaDescription,
  alternates: { canonical: "/c/" },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title,
    description: site.metaDescription,
    url: "/c/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "The strength floor at The Iron Temple, Dalanwala, Dehradun." }],
  },
  twitter: { card: "summary_large_image", title, description: site.metaDescription, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f4f3f1",
  colorScheme: "light",
};

// children typed directly: the generated LayoutProps<"/c"> only exists after the next type generation
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* before first paint: reveal styles apply only when JS runs */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }} />
      </head>
      <body className="fy" suppressHydrationWarning>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SmoothScroll />
        <Nav />
        {children}
        <Quickbar />
        <DesignSwitch current="c" />
      </body>
    </html>
  );
}
