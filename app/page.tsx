import NotchNavbar from "@/components/layout/notch-navbar";
import Hero from "@/components/sections/hero";
import PortfolioSection from "@/components/sections/portfolio";
// import TimelineSection from "@/components/sections/timeline";
import Jornada from "@/components/sections/jornada";
import {ServicesSection} from "@/components/sections/services";
import AboutSection from "@/components/sections/about";
import FaqSection from "@/components/sections/faq";
import CtaFooter from "@/components/sections/cta-footer";
import {Suspense} from "react";

export default function Home() {
  return (
    <main>
      <NotchNavbar />
      <Hero />
      <PortfolioSection />
      <Jornada />
      <ServicesSection />
      <AboutSection />
      <FaqSection />
      <Suspense fallback={<div aria-hidden="true" className="min-h-screen bg-black" />}>
        <CtaFooter />
      </Suspense>{" "}
    </main>
  );
}
