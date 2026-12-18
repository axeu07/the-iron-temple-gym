import Hero from "@/components/fy/Hero";
import Tapes from "@/components/fy/Tapes";
import Method from "@/components/fy/Method";
import Numbers from "@/components/fy/Numbers";
import Pillars from "@/components/fy/Pillars";
import Programs from "@/components/fy/Programs";
import Hours from "@/components/fy/Hours";
import Plans from "@/components/fy/Plans";
import Results from "@/components/fy/Results";
import Notice from "@/components/fy/Notice";
import Coaches from "@/components/fy/Coaches";
import Faq from "@/components/fy/Faq";
import Book from "@/components/fy/Book";
import Visit from "@/components/fy/Visit";
import Footer from "@/components/fy/Footer";
import Reveal from "@/components/fy/Reveal";
import { jsonLd } from "@/lib/seo";

export default function OptionC() {
  return (
    <>
      <main id="main">
        <Hero />
        <Tapes />
        <Method />
        <Numbers />
        <Pillars />
        <Programs />
        <Hours />
        <Plans />
        <Results />
        <Notice />
        <Coaches />
        <Faq />
        <Book />
        <Visit />
      </main>
      <Footer />
      <Reveal />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
