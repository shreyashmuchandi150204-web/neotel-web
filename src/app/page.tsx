import React from "react";
import SiteShell from "@/components/SiteShell";
import HeroCarousel from "@/components/HeroCarousel";
import StatsCounterSection from "@/components/StatsCounterSection";
import ServicePackagesSection from "@/components/ServicePackagesSection";
import CoverageChecker from "@/components/CoverageChecker";
import ValuePlanSection from "@/components/ValuePlanSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CommitmentSection from "@/components/CommitmentSection";
import RevolutionSection from "@/components/RevolutionSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import GetReadySection from "@/components/GetReadySection";

export default function HomePage() {
  return (
    <SiteShell>
      <HeroCarousel />
      <StatsCounterSection />
      <ServicePackagesSection />
      <CoverageChecker />
      <ValuePlanSection />
      <HowItWorksSection />
      <CommitmentSection />
      <RevolutionSection />
      <TestimonialsSection />
      <FaqSection />
      <GetReadySection />
    </SiteShell>
  );
}
