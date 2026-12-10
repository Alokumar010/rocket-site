import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import RocketScrollShowcase from "@/components/sections/RocketScrollShowcase";
import InvestorBanner from "@/components/sections/InvestorBanner";
import CompanyJourneySection from "@/components/sections/CompanyJourneySection";
import NewsGridSection from "@/components/sections/NewsGridSection";
import LaunchCtaSection from "@/components/sections/LaunchCtaSection";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-black">
      <Navbar />
      <HeroSection />
      <RocketScrollShowcase />
      <InvestorBanner />
      <CompanyJourneySection />
      <NewsGridSection />
      <LaunchCtaSection />
      <Footer />
    </main>
  );
}
