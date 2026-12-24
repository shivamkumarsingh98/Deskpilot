import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ModelStrip } from "@/components/ModelStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { CompanionSection } from "@/components/CompanionSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { WhoItsForSection } from "@/components/WhoItsForSection";
import { CompareSection } from "@/components/CompareSection";
import { OpenSourceSection } from "@/components/OpenSourceSection";
import { FaqSection } from "@/components/FaqSection";
import { InstallSection } from "@/components/InstallSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fcfcfb]">
      <Header />
      <main>
        <HeroSection />
        <ModelStrip />
        <HowItWorks />
        <CompanionSection />
        <UseCasesSection />
        <WhoItsForSection />
        <CompareSection />
        <OpenSourceSection />
        <FaqSection />
        <InstallSection />
      </main>
      <Footer />
    </div>
  );
}
