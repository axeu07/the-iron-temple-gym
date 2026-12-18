import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";
import "./home.css";

/** Opening page: choose design Option A (/a/) or Option B (/b/). Its own root layout, so it loads neither design's CSS. */
const serif = Cormorant_Garamond({ variable: "--ff-serif", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap" });
const sans = Manrope({ variable: "--ff-sans", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${site.name}, Dehradun | Choose a design`,
  description: site.metaDescription,
  alternates: { canonical: "/" },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  // a review page for choosing between two designs: keep it out of search results
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#0a0908", colorScheme: "dark" };

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
