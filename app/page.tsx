import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { TrustIndicators } from "@/components/sections/TrustIndicators";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Industries } from "@/components/sections/Industries";
import { WhyRMines } from "@/components/sections/WhyRMines";
import { Approach } from "@/components/sections/Approach";
import { Leadership } from "@/components/sections/Leadership";
import { CoreValues } from "@/components/sections/CoreValues";
import { GlobalPresence } from "@/components/sections/GlobalPresence";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustIndicators />
        <About />
        <Services />
        <Industries />
        <WhyRMines />
        <Approach />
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
