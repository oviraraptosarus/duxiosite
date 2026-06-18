import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/layout/mobile-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { InlineCTA } from "@/components/sections/inline-cta";
import { ExampleAuditSection } from "@/components/sections/example-audit";
import { ServicesPreviewSection } from "@/components/sections/services-preview";
import { ScorecardPreviewSection } from "@/components/sections/scorecard-preview";
import { ConversionSection } from "@/components/sections/conversion-section";
import { FaqSection } from "@/components/sections/faq-section";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <HeroSection />

        <InlineCTA
          eyebrow="Proof"
          title="See the sample audit before you book."
          copy="The audit shows exactly how Duxio maps a leak, measures the gap, and recommends the first fix."
          cta="View sample audit"
          href="#audit"
        />

        <ExampleAuditSection />

        <InlineCTA
          eyebrow="Services"
          title="See what Duxio actually builds."
          copy="Three focused systems: capture, follow-up, and visibility. Nothing extra."
          cta="View services"
          href="#services"
        />

        <ServicesPreviewSection />

        <InlineCTA
          eyebrow="Scorecard"
          title="Run the leak check."
          copy="Five questions reveal how much demand is slipping through the cracks."
          cta="Open scorecard"
          href="#scorecard"
        />

        <ScorecardPreviewSection />

        <ConversionSection />
        <FaqSection />
      </main>

      <MobileCTA />
      <Footer />
    </>
  );
}
