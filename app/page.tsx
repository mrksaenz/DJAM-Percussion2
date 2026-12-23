import { AboutSection } from "@/components/about-section";
import { BioSection } from "@/components/bio-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { FacebookEmbedSection } from "@/components/facebook-embed-section";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { InsightsSection } from "@/components/insights-section";
import { PortfolioSection } from "@/components/portfolio-section";
import { SamplesSection } from "@/components/samples-section";
import { TailoredSection } from "@/components/tailored-section";
import { SiteBackdrop } from "@/components/site-backdrop";

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteBackdrop />
      <Header />
      <HeroSection />
      <AboutSection />
      <BioSection />
      <PortfolioSection />
      <SamplesSection />
      <TailoredSection />
      <InsightsSection />
      <FacebookEmbedSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
