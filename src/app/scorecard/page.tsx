import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/layout/mobile-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { InlineCTA } from "@/components/sections/inline-cta";
import { ScorecardSection } from "@/components/sections/scorecard-section";
import { SectionHeading } from "@/components/ui/section-heading";
import { scorecardPreview } from "@/lib/content";

export default function ScorecardPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="pt-[6.5rem] pb-10 md:pt-[8rem] md:pb-14">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Scorecard"
              title="See the leak score before the call."
              copy="Five questions reveal what is costing you bookings, follow-up, and visibility."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {scorecardPreview.map((item) => (
                <div key={item.label} className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_16px_50px_rgba(16,24,40,0.06)]">
                  <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    {item.label}
                  </div>
                  <div className="mt-2 serif text-3xl leading-none tracking-[-0.04em] text-[var(--ink)]">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ScorecardSection />

        <InlineCTA
          eyebrow="Next"
          title="Book the diagnosis if the leak is clear."
          copy="The scorecard is the fastest way to see what needs to be fixed first."
          cta="Book audit"
          href="/book"
        />
      </main>

      <MobileCTA />
      <Footer />
    </>
  );
}
