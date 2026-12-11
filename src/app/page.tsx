import Hero from "@/components/landing/HeroNew";
import Features from "@/components/landing/FeaturesNew";
import HowItWorks from "@/components/landing/HowItWorksNew";
import Pricing from "@/components/landing/Pricing";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import Cta from "@/components/landing/Cta";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <CostCalculator />
      <HowItWorks />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
