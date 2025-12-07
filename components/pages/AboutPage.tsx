"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutMissionVision from "@/components/about/AboutMissionVision";
import AboutWhyChooseUs from "@/components/about/AboutWhyChooseUs";
import FounderSection from "@/components/about/FounderSection";
import AboutTeam from "@/components/about/AboutTeam";
import FinalContactCTA from "@/components/FinalContactCTA";

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <AboutIntro />
      <AboutMissionVision />
      <AboutWhyChooseUs />
      <FounderSection />
      <AboutTeam />
      <FinalContactCTA />
      <Footer />
    </main>
  );
}

