import Hero from "@/components/Hero";
import Creed from "@/components/Creed";
import Bands from "@/components/Bands";
import Temples from "@/components/Temples";
import Sanctum from "@/components/Sanctum";
import Rituals from "@/components/Rituals";
import Forge from "@/components/Forge";
import Guardians from "@/components/Guardians";
import Testament from "@/components/Testament";
import Legacy from "@/components/Legacy";
import Offering from "@/components/Offering";
import Relics from "@/components/Relics";
import Oath from "@/components/Oath";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import { jsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Creed />
        <Bands />
        <Temples />
        <Sanctum />
        <Rituals />
        <Forge />
        <Guardians />
        <Testament />
        <Legacy />
        <Bands variant="b" />
        <Offering />
        <Relics />
        <Oath />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
