import React from "react";
import SiteShell from "@/components/SiteShell";
import HeroCarousel from "@/components/HeroCarousel";
<<<<<<< HEAD
import CommitmentSection from "@/components/CommitmentSection";
import ValuePlanSection from "@/components/ValuePlanSection";
import RevolutionSection from "@/components/RevolutionSection";
=======
import StatsCounterSection from "@/components/StatsCounterSection";
import ServicePackagesSection from "@/components/ServicePackagesSection";
import CoverageChecker from "@/components/CoverageChecker";
import ValuePlanSection from "@/components/ValuePlanSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import CommitmentSection from "@/components/CommitmentSection";
import RevolutionSection from "@/components/RevolutionSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
import GetReadySection from "@/components/GetReadySection";

export default function HomePage() {
  return (
    <SiteShell>
<<<<<<< HEAD
      {/* 1. Full-bleed dark-scrimmed hero + overlapping 3-column feature strip */}
      <HeroCarousel />
      {/* 2. Staggered 2-photo collage + floating badge + Welcome to Neotel split */}
      <CommitmentSection />
      {/* 3. Dark band: Discover Your Best Value Plan + nested white plan & app card */}
      <ValuePlanSection />
      {/* 4. Dark full-width 5G Plus Revolution banner */}
      <RevolutionSection />
      {/* 5. Clean white 3-column icon closing band */}
=======
      {/* 1. NetBand Hero Banner + Feature Strip */}
      <HeroCarousel />

      {/* 2. NetBand Performance Stats Counter Band */}
      <StatsCounterSection />

      {/* 3. NetBand Services & Packages Showcase */}
      <ServicePackagesSection />

      {/* 4. NetBand Interactive District Network Coverage Checker */}
      <CoverageChecker />

      {/* 5. Pricing Plans & Interactive Broadband Comparison Matrix */}
      <ValuePlanSection />

      {/* 6. NetBand 4-Step Connection & Installation Process */}
      <HowItWorksSection />

      {/* 7. Neotel Island Commitment & Network Infrastructure */}
      <CommitmentSection />

      {/* 8. 5G Plus High-Speed Tech Revolution Banner */}
      <RevolutionSection />

      {/* 9. NetBand Customer Reviews & Ratings Grid */}
      <TestimonialsSection />

      {/* 10. NetBand Interactive FAQ Accordion */}
      <FaqSection />

      {/* 11. Neotel SelfCare App & Quick Contact Closing Band */}
>>>>>>> b2012d2 (Rebuild homepage with NetBand-style professional template)
      <GetReadySection />
    </SiteShell>
  );
}
