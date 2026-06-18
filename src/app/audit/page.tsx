import Link from "next/link";
import { Activity, ArrowRight, FileText, LayoutTemplate, Map, Sparkles, Waves } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { MobileCTA } from "@/components/layout/mobile-cta";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { InlineCTA } from "@/components/sections/inline-cta";
import { auditDriveUrl, auditDrivePreviewUrl } from "@/lib/content";

const stats = [
  { icon: FileText, title: "15 pages", detail: "Executive summary, leak map, roadmap" },
  { icon: Map, title: "Flow map", detail: "Capture → route → book" },
  { icon: Activity, title: "Leak analysis", detail: "Ranked by impact" },
  { icon: LayoutTemplate, title: "Roadmap", detail: "4-week deployment" },
];

const findings = [
  ["Response", "4+ hour delay", "High"],
  ["Booking", "Manual confirmation", "Medium"],
  ["Follow-up", "No sequence coverage", "High"],
  ["Visibility", "35% coverage", "Low"],
];

export default function AuditPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="pt-[6.5rem] pb-10 md:pt-[8rem] md:pb-14">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Audit"
              title="See a full sample revenue audit."
              copy="This is the exact style of diagnostic Duxio uses to map the flow, find the leak, and show the first system worth building."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl">
                  <item.icon size={18} className="text-[var(--signal)]" />
                  <div className="mt-4 serif text-3xl leading-none tracking-[-0.04em] text-[var(--ink)]">
                    {item.title}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/book">
                  Book audit
                  <ArrowRight size={16} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <a href={auditDriveUrl} target="_blank" rel="noreferrer">
                  Open Drive audit
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="relative py-20 md:py-24">
          <div className="container-shell grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
            <div className="space-y-5">
              <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mono text-[0.65rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                      Executive summary
                    </div>
                    <h2 className="mt-3 serif text-3xl leading-[1.05] tracking-[-0.04em] text-[var(--ink)] md:text-4xl">
                      The leak shows up before the call.
                    </h2>
                  </div>
                  <div className="grid size-16 place-items-center rounded-full border border-[rgba(201,123,69,0.16)] bg-[radial-gradient(circle_at_40%_30%,rgba(201,123,69,0.22),transparent_36%),var(--surface-strong)]">
                    <Waves size={18} className="text-[var(--signal)]" />
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Leak score", "7.8 / 10"],
                    ["Response risk", "High"],
                    ["Recovery", "35–55%"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-4">
                      <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                        {label}
                      </div>
                      <div className="mt-2 serif text-2xl leading-none tracking-[-0.04em] text-[var(--ink)]">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[linear-gradient(135deg,rgba(201,123,69,0.08),transparent_42%),var(--surface)] p-4">
                  <div className="flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-[var(--signal)]">
                    <Sparkles size={14} />
                    Priority action
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[var(--ink-muted)]">
                    Fix the response layer first. The fastest gains come from speeding up contact, qualification, and booking.
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl">
                <div className="mono text-[0.65rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                  What the audit includes
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--ink-muted)]">
                  <li>Executive summary with leak severity</li>
                  <li>Revenue flow map with drop-off points</li>
                  <li>Leak analysis ranked by impact</li>
                  <li>Recommended system architecture</li>
                  <li>Implementation roadmap and outcomes</li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-2 pb-4">
                  <div>
                    <div className="mono text-[0.65rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                      Drive preview
                    </div>
                    <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                      Open the full report directly
                    </div>
                  </div>
                  <Button asChild variant="secondary" size="sm">
                    <a href={auditDriveUrl} target="_blank" rel="noreferrer">
                      Open audit
                      <ArrowRight size={15} />
                    </a>
                  </Button>
                </div>
                <iframe
                  src={auditDrivePreviewUrl}
                  title="Duxio sample audit preview"
                  className="mt-4 h-[56vh] w-full rounded-[1.5rem] border border-[var(--line)] bg-white"
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
                  <div>
                    <div className="mono text-[0.65rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                      Audit matrix
                    </div>
                    <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                      A fast visual summary before opening the full report
                    </div>
                  </div>
                  <div className="rounded-full border border-[var(--line)] bg-[var(--surface-strong)] px-3 py-1 text-[0.68rem] font-medium text-[var(--ink-muted)]">
                    Google Drive
                  </div>
                </div>

                <div className="mt-6 grid gap-4 lg:grid-cols-[0.98fr_1.02fr]">
                  <div className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4">
                    <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                      Revenue flow map
                    </div>
                    <div className="mt-4 space-y-3">
                      {findings.map(([stage, note, risk], index) => (
                        <div key={stage} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
                          <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                            {String(index + 1).padStart(2, "0")}
                          </div>
                          <div>
                            <div className="font-medium text-[var(--ink)]">{stage}</div>
                            <div className="text-xs leading-5 text-[var(--ink-subtle)]">{note}</div>
                          </div>
                          <div className={cnRisk(risk)}>{risk}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4">
                      <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                        System snapshot
                      </div>
                      <div className="mt-4 h-44 rounded-[1.5rem] border border-[var(--line)] bg-[radial-gradient(circle_at_20%_20%,rgba(201,123,69,0.2),transparent_20%),radial-gradient(circle_at_80%_20%,rgba(107,142,160,0.18),transparent_24%),radial-gradient(circle_at_60%_80%,rgba(43,155,104,0.1),transparent_22%),var(--surface)] p-4">
                        <div className="flex h-full flex-col justify-between">
                          <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                            <span>Response</span>
                            <span>&lt;5m</span>
                          </div>
                          <div className="h-px w-full bg-[linear-gradient(90deg,transparent,var(--signal),transparent)] opacity-60" />
                          <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                            <span>Booking</span>
                            <span>21%</span>
                          </div>
                          <div className="h-px w-full bg-[linear-gradient(90deg,transparent,var(--success),transparent)] opacity-60" />
                          <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                            <span>Visibility</span>
                            <span>100%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                            Open the full report
                          </div>
                          <div className="mt-1 text-sm text-[var(--ink-muted)]">
                            The document lives in Google Drive.
                          </div>
                        </div>
                        <Button asChild variant="secondary" size="sm">
                          <a href={auditDriveUrl} target="_blank" rel="noreferrer">
                            Open audit
                            <ArrowRight size={15} />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl">
                <div className="mono text-[0.65rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                  Why it matters
                </div>
                <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                  Prospects do not need more explanation. They need to see that the diagnostic process is concrete, structured, and designed to reveal the first fix quickly.
                </p>
              </div>
            </div>
          </div>
        </section>

        <InlineCTA
          eyebrow="Next"
          title="See the systems that fix the leak."
          copy="Services shows how Duxio turns the audit into a live system."
          cta="View services"
          href="/services"
        />
      </main>

      <MobileCTA />
      <Footer />
    </>
  );
}

function cnRisk(risk: string) {
  const base = "rounded-full border px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em]";
  if (risk === "High") return `${base} border-[rgba(212,79,79,0.16)] bg-[rgba(212,79,79,0.08)] text-[var(--danger)]`;
  if (risk === "Medium") return `${base} border-[rgba(201,123,69,0.16)] bg-[rgba(201,123,69,0.08)] text-[var(--signal)]`;
  return `${base} border-[rgba(43,155,104,0.16)] bg-[rgba(43,155,104,0.08)] text-[var(--success)]`;
}
