"use client";

import { useCallback, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnniversaryIntro from "./AnniversaryIntro";
import AnniversaryHero from "./AnniversaryHero";
import AnniversaryShowcase from "./AnniversaryShowcase";

export default function AnniversaryExperience() {
  const [heroRevealed, setHeroRevealed] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  return (
    <>
      <AnniversaryIntro onRevealStart={handleRevealStart} />
      <Navbar visible={heroRevealed} />
      <main>
        <AnniversaryHero revealed={heroRevealed} />
        <AnniversaryShowcase />
      </main>
      <Footer />
    </>
  );
}
