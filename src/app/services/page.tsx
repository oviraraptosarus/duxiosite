import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/layout/mobile-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { InlineCTA } from "@/components/sections/inline-cta";
import { ServicesSection } from "@/components/sections/services-section";
import { SectionHeading } from "@/components/ui/section-heading";

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="pt-[6.5rem] pb-10 md:pt-[8rem] md:pb-14">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Services"
              title="What Duxio actually builds."
              copy="Three focused systems: capture, booking and follow-up, and revenue visibility."
            />
          </div>
        </section>

        <ServicesSection />

        <InlineCTA
          eyebrow="Next"
          title="See the audit that guides the build."
          copy="The sample audit shows how the systems are chosen before implementation starts."
          cta="View sample audit"
          href="/audit"
        />
      </main>

      <MobileCTA />
      <Footer />
    </>
  );
}
