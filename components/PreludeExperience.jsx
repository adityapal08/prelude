"use client";

import { useCallback, useState } from "react";
import PageLoader from "@/components/PageLoader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AnniversaryBanner from "@/components/anniversary/AnniversaryBanner";
import AboutSection from "@/components/AboutSection";
import ProgramsSection from "@/components/ProgramsSection";
import WhyPreludeSection from "@/components/WhyPreludeSection";
import GallerySection from "@/components/GallerySection";
import CtaSection from "@/components/CtaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function PreludeExperience() {
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  return (
    <>
      <PageLoader onRevealStart={handleRevealStart} />
      <Navbar visible={heroRevealed} />
      <main>
        <HeroSection revealed={heroRevealed} />
        <AnniversaryBanner />
        <AboutSection />
        <ProgramsSection />
        <WhyPreludeSection />
        <GallerySection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
