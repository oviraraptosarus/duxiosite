import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/layout/mobile-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { ConversionSection } from "@/components/sections/conversion-section";
import { InlineCTA } from "@/components/sections/inline-cta";
import { SectionHeading } from "@/components/ui/section-heading";

export default function BookPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="pt-[6.5rem] pb-10 md:pt-[8rem] md:pb-14">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Book"
              title="Run the diagnosis, then book the call."
              copy="A short conversation that reveals the biggest leak and the first system worth building."
            />
          </div>
        </section>

        <ConversionSection />

        <InlineCTA
          eyebrow="Next"
          title="Still deciding? See the sample audit."
          copy="The audit shows the exact style of diagnosis and the types of systems Duxio recommends."
          cta="View sample audit"
          href="/audit"
        />
      </main>

      <MobileCTA />
      <Footer />
    </>
  );
}
