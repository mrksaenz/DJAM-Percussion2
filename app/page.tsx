import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { InsightsSection } from "@/components/insights-section";
import { PortfolioSection } from "@/components/portfolio-section";
import { SiteBackdrop } from "@/components/site-backdrop";

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <InsightsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
