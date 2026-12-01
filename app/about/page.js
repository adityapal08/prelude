import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import LiveExperienceCounter from "@/components/about/LiveExperienceCounter";
import TeachingPhilosophy from "@/components/about/TeachingPhilosophy";
import PreludeJourneySection from "@/components/about/PreludeJourneySection";

export const metadata = {
  title: "About Us – SHYAMAL MANNA | PRELUDE Guitar Learning Institute",
  description:
    "Meet Shyamal Manna, the mentor behind PRELUDE Guitar Institute in Maheshtala, Kolkata, bringing 21+ years of guitar teaching, rhythm, and musical guidance.",
  openGraph: {
    title: "Meet the Mentor Behind the Music – SHYAMAL MANNA | PRELUDE",
    description:
      "21+ years of teaching, inspiring and shaping musical journeys at PRELUDE Guitar Institute.",
    type: "website",
    locale: "en_IN",
  },
};

export default function AboutUsPage() {
  return (
    <>
      <Navbar visible />
      <main>
        <AboutHero />
        <LiveExperienceCounter />
        <TeachingPhilosophy />
        <PreludeJourneySection />
      </main>
      <Footer />
    </>
  );
}
