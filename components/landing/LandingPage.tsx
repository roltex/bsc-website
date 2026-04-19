"use client";

import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { PartnerStrip } from "./PartnerStrip";
import { About } from "./About";
import { Offer } from "./Offer";
import { Process } from "./Process";
import { Solutions } from "./Solutions";
import { WhyUs } from "./WhyUs";
import { Industries } from "./Industries";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { ScrollProgress } from "./ScrollProgress";
import { PageWidgets } from "./PageWidgets";

export function LandingPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <PartnerStrip />
        <PageWidgets />
        <About />
        <Offer />
        <Process />
        <Solutions />
        <WhyUs />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
