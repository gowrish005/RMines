import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { OriginSheet } from "@/components/sections/story/OriginSheet";
import { PrinciplesSheet } from "@/components/sections/story/PrinciplesSheet";
import { Services } from "@/components/sections/Services";
import { Industries } from "@/components/sections/Industries";
import { Approach } from "@/components/sections/Approach";
import { WhyRMines } from "@/components/sections/WhyRMines";
import { Leadership } from "@/components/sections/Leadership";
import { CoreValues } from "@/components/sections/CoreValues";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";

/** The drawing set, sheet by sheet (see lib/data/navigation.ts). */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <OriginSheet />
        <PrinciplesSheet />
        <Services />
        <Industries />
        <Approach />
        <WhyRMines />
        <Leadership />
        <CoreValues />
        <GlobalPresence />
        <Careers />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
