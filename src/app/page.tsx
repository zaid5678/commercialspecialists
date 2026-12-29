import { HeroSection } from "@/components/HeroSection";
import { SectorsTrustStrip } from "@/components/SectorsTrustStrip";
import { CoreServicesSection } from "@/components/CoreServicesSection";
import { FaultDiagnosticSection } from "@/components/FaultDiagnosticSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { HomeQuoteAndFaqSection } from "@/components/HomeQuoteSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SectorsTrustStrip />
      <CoreServicesSection />
      <FaultDiagnosticSection />
      <ServiceAreasSection />
      <EmergencyCtaBanner />
      <HomeQuoteAndFaqSection />
    </>
  );
}
