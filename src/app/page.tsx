import { HeroSection } from "@/components/HeroSection";
import { CoreServicesSection } from "@/components/CoreServicesSection";
import { FaultDiagnosticSection } from "@/components/FaultDiagnosticSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ServiceAreasSection } from "@/components/ServiceAreasSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { EmergencyCtaBanner } from "@/components/EmergencyCtaBanner";
import { HomeQuoteAndFaqSection } from "@/components/HomeQuoteSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoreServicesSection />
      <FaultDiagnosticSection />
      <CaseStudiesSection />
      <ServiceAreasSection />
      <TestimonialsSection />
      <EmergencyCtaBanner />
      <HomeQuoteAndFaqSection />
    </>
  );
}
