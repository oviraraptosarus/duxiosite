import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scorecardPreview } from "@/lib/content";

const journey = [
  { label: "Instagram", note: "Attention enters", risk: false },
  { label: "DM / form", note: "Lead is captured", risk: false },
  { label: "Qualification", note: "Response delay begins", risk: true },
  { label: "Booking", note: "Manual confirmation", risk: true },
  { label: "Call", note: "Revenue is created", risk: false },
];

const outcomeMetrics = [
  { label: "Response speed", value: "92%", width: "92%" },
  { label: "Booking automation", value: "87%", width: "87%" },
  { label: "Visibility score", value: "100%", width: "100%" },
];

export function ScorecardPreviewSection() {
  return (
    <section id="scorecard" className="relative py-20 md:py-24">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
        <div>
          <div className="mono mb-4 text-[0.68rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
            Scorecard
          </div>
          <h2 className="serif text-balance text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.055em] text-[var(--ink)]">
            See the leak score before the call.
          </h2>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-7 text-[var(--ink-muted)]">
            Five questions reveal where demand is slipping before you ever commit to a project.
          </p>

          <div className="mt-6 grid max-w-lg gap-3 sm:grid-cols-3">
            {scorecardPreview.map((item) => (
              <div
                key={item.label}
                className="panel rounded-[1.5rem] p-4 shadow-[0_16px_36px_rgba(16,24,40,0.05)]"
              >
                <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  {item.label}
                </div>
                <div className="mt-2 serif text-[clamp(1.45rem,2.4vw,2rem)] leading-none tracking-[-0.04em] text-[var(--ink)]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <Button asChild size="lg" className="mt-7 rounded-full">
            <Link href="/scorecard">
              Open scorecard
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>

        <div className="panel rounded-[2rem] p-4 shadow-[0_16px_50px_rgba(16,24,40,0.06)] md:p-5">
          <div className="relative overflow-hidden rounded-[1.65rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4 md:p-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_12%,rgba(201,123,69,0.08),transparent_22%),radial-gradient(circle_at_84%_16%,rgba(107,142,160,0.08),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.18),transparent_38%,transparent_64%,rgba(201,123,69,0.06))]" />
            <div className="relative flex items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
              <div>
                <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  Leak journey
                </div>
                <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                  Where demand breaks first
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,123,69,0.16)] bg-[rgba(201,123,69,0.08)] px-3 py-1 text-[0.68rem] font-medium text-[var(--signal)]">
                <AlertTriangle size={13} />
                Leak detected
              </div>
            </div>

            <div className="relative mt-6 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="rounded-[1.55rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4 md:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                      Instagram → Call
                    </div>
                    <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                      The visible path
                    </div>
                  </div>
                  <div className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[0.68rem] font-medium text-[var(--ink-muted)]">
                    Live audit
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {journey.map((item, index) => (
                    <div
                      key={item.label}
                      className="relative overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] px-4 py-4"
                    >
                      <div className="absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,var(--copper-2),var(--success))] opacity-80" />
                      <div className="flex items-start justify-between gap-3 pl-2">
                        <div className="min-w-0">
                          <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                            0{index + 1}
                          </div>
                          <div className="mt-2 text-base font-semibold tracking-[-0.03em] text-[var(--ink)]">
                            {item.label}
                          </div>
                          <div className="mt-1 max-w-[20ch] text-sm leading-6 text-[var(--ink-muted)]">
                            {item.note}
                          </div>
                        </div>
                        <div
                          className={
                            item.risk
                              ? "mt-1 size-2 rounded-full bg-[var(--danger)] shadow-[0_0_0_4px_rgba(212,79,79,0.08)]"
                              : "mt-1 size-2 rounded-full bg-[var(--success)] shadow-[0_0_0_4px_rgba(43,155,104,0.08)]"
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[1.55rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4">
                  <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Leak summary
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <div className="serif text-[clamp(2.1rem,3.2vw,3rem)] leading-none tracking-[-0.06em] text-[var(--ink)]">
                        7.8
                      </div>
                      <div className="mt-2 text-sm text-[var(--ink-muted)]">Moderate risk</div>
                    </div>
                    <div className="flex h-16 w-16 items-end gap-1 rounded-full border border-[var(--line)] bg-[radial-gradient(circle_at_40%_30%,rgba(201,123,69,0.24),transparent_34%),radial-gradient(circle_at_60%_70%,rgba(107,142,160,0.18),transparent_30%),var(--surface)] px-3 pb-3 pt-3 md:h-20 md:w-20">
                      <div className="h-1/2 w-1 rounded-full bg-[var(--copper-2)] opacity-60" />
                      <div className="h-[62%] w-1 rounded-full bg-[var(--signal)] opacity-60" />
                      <div className="h-[78%] w-1 rounded-full bg-[var(--success)] opacity-60" />
                      <div className="h-[48%] w-1 rounded-full bg-[var(--ice)] opacity-60" />
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.55rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4">
                  <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Diagnosis + fix plan
                  </div>
                  <div className="mt-3 space-y-3">
                    <div className="rounded-[1.15rem] border border-[var(--line)] bg-[var(--surface)] p-3">
                      <div className="text-sm font-medium text-[var(--ink)]">Primary failure</div>
                      <div className="mt-1 text-sm leading-6 text-[var(--ink-muted)]">Response delay and manual booking friction</div>
                    </div>
                    <div className="rounded-[1.15rem] border border-[var(--line)] bg-[var(--surface)] p-3">
                      <div className="text-sm font-medium text-[var(--ink)]">Fix plan</div>
                      <div className="mt-1 text-sm leading-6 text-[var(--ink-muted)]">Capture, qualify, route, and remind automatically</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.55rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4 md:col-span-2 lg:col-span-1">
                  <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Expected result
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[rgba(201,123,69,0.12)]">
                    <div className="h-full w-[72%] rounded-full bg-[linear-gradient(90deg,var(--copper-2),var(--success))]" />
                  </div>
                  <div className="mt-3 text-sm font-medium text-[var(--ink)]">
                    Faster response and cleaner follow-up are the first systems to fix.
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 md:col-span-2 lg:col-span-1">
                  {outcomeMetrics.map((metric) => (
                    <div key={metric.label} className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] p-4">
                      <div className="mono text-[0.6rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                        {metric.label}
                      </div>
                      <div className="mt-2 serif text-[clamp(1.45rem,2.4vw,2rem)] leading-none tracking-[-0.04em] text-[var(--ink)]">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
