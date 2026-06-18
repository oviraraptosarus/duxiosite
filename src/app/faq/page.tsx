import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/layout/mobile-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { FaqSection } from "@/components/sections/faq-section";
import { InlineCTA } from "@/components/sections/inline-cta";
import { SectionHeading } from "@/components/ui/section-heading";

export default function FaqPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="pt-[6.5rem] pb-10 md:pt-[8rem] md:pb-14">
          <div className="container-shell">
            <SectionHeading
              eyebrow="FAQ"
              title="Answers before the first call."
              copy="Short answers to the most common questions about scope, timing, and fit."
              align="center"
            />
          </div>
        </section>

        <FaqSection />

        <InlineCTA
          eyebrow="Next"
          title="Ready to diagnose the leak?"
          copy="Book the audit when the next step is clear."
          cta="Book audit"
          href="/book"
        />
      </main>

      <MobileCTA />
      <Footer />
    </>
  );
}
