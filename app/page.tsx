import { Footer } from "@/components/landing/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PortfolioSection } from "@/components/landing/PortfolioSection";
import { PreviewSection } from "@/components/landing/PreviewSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { PublicNavbar } from "@/components/landing/PublicNavbar";
import { ServicesSection } from "@/components/landing/ServicesSection";

export default function HomePage() {
  return (
    <main>
      <PublicNavbar />
      <HeroSection />
      <HowItWorksSection />
      <ServicesSection />
      <PortfolioSection />
      <PreviewSection />
      <PricingSection />
      <Footer />
    </main>
  );
}
