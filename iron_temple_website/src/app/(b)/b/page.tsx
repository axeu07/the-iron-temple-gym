import Hero from "@/components/ik/Hero";
import Philosophy from "@/components/ik/Philosophy";
import { Marquee, Seam } from "@/components/ik/BrushBands";
import { bands, programs } from "@/lib/ik/content";
import Programs from "@/components/ik/Programs";
import Boxing from "@/components/ik/Boxing";
import Sensei from "@/components/ik/Sensei";
import Tribe from "@/components/ik/Tribe";
import Proof from "@/components/ik/Proof";
import Plans from "@/components/ik/Plans";
import Footer from "@/components/ik/Footer";
import { jsonLd } from "@/lib/ik/seo";
import "@/components/ik/compact-tail.css";
import "@/components/ik/tail-motion.css"; // scroll motion for Restore / Sensei / Tribe / Plans
import "./mobile.css"; // phone-only compaction
import "@/components/ik/iron.css"; // Iron Temple theme layer: keep last so it wins

export default function OptionTwo() {
  return (
    <>
      <main id="main">
        <Hero />
        <Philosophy />
        <Seam />
        <Programs />
        <Boxing />
        <Marquee words={programs.list.map((p) => p.name)} />
        <Sensei />
        <Tribe />
        <Proof />
        <Marquee words={[...bands.b]} tone="paper" />
        <Plans />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
