import FAQ from "@/components/landing/FAQ";
import Features from "@/components/landing/Features";
import FinalCTA from "@/components/landing/FinalCTA";
import HeroSection from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
export default function Home() {
  return (
    <main>
      <HeroSection />
      <Features />
      <HowItWorks />
      <WhyChooseUs />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
