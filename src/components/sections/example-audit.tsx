import { Activity, AlertTriangle, ArrowRight, CheckCircle2, FileText, LayoutTemplate, Map, Waves } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { auditDriveUrl } from "@/lib/content";

const auditStats = [
  { icon: FileText, label: "Pages", value: "15" },
  { icon: Map, label: "Flow", value: "Mapped" },
  { icon: LayoutTemplate, label: "System", value: "Visual" },
  { icon: Activity, label: "Plan", value: "4 weeks" },
];

const flowRows = [
  { stage: "Instagram", note: "Attention enters" },
  { stage: "DM / form", note: "Lead is captured" },
  { stage: "Qualification", note: "Response delay begins", risk: true },
  { stage: "Booking", note: "Manual confirmation", risk: true },
  { stage: "Call", note: "Revenue is created" },
];

const systemTiles = [
  ["Instant capture", "Forms, missed calls, and DMs"],
  ["Qualification logic", "Fit and urgency before handoff"],
  ["Booking routing", "Calendar + reminder coverage"],
  ["Visibility", "What came in and what stalled"],
];

export function ExampleAuditSection() {
  return (
    <section id="audit" className="relative py-20 md:py-24">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Example audit"
          title="See how Duxio finds the leak."
          copy="A sample diagnostic shows the style of analysis before any build starts."
        />

        <Reveal delay={0.08}>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {auditStats.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-4 shadow-[0_14px_36px_rgba(16,24,40,0.05)] backdrop-blur-2xl"
              >
                <div className="flex items-center gap-3">
                  <item.icon size={16} className="text-[var(--signal)]" />
                  <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    {item.label}
                  </div>
                </div>
                <div className="mt-3 serif text-[clamp(1.7rem,2.8vw,2.3rem)] leading-none tracking-[-0.04em] text-[var(--ink)]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          <Reveal delay={0.14}>
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl md:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(201,123,69,0.08),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(107,142,160,0.08),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.12),transparent_32%,transparent_72%,rgba(201,123,69,0.04))]" />
              <div className="absolute -left-8 top-16 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(201,123,69,0.12),transparent_64%)] blur-2xl motion-bg__beam motion-bg__beam--two" />
              <div className="relative flex items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
                <div>
                  <div className="mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Revenue flow snapshot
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
                        Capture → route → book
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
                    {flowRows.map((item, index) => (
                      <div
                        key={item.stage}
                        className="relative overflow-hidden rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] px-4 py-4"
                      >
                        <div className="absolute inset-y-0 left-0 w-1.5 bg-[linear-gradient(180deg,var(--copper-2),var(--success))] opacity-80" />
                        <div className="flex items-start justify-between gap-3 pl-2">
                          <div className="min-w-0">
                            <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                              0{index + 1}
                            </div>
                            <div className="mt-2 text-base font-semibold tracking-[-0.03em] text-[var(--ink)]">
                              {item.stage}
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
                      Leak severity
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
                      Recovery path
                    </div>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[rgba(201,123,69,0.12)]">
                      <div className="h-full w-[72%] rounded-full bg-[linear-gradient(90deg,var(--copper-2),var(--success))]" />
                    </div>
                    <div className="mt-3 text-sm font-medium text-[var(--ink)]">
                      Fast response and cleaner follow-up are the first systems to fix.
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 md:col-span-2 lg:col-span-1">
                    {[
                      ["Response", "<5m"],
                      ["Booking", "21%"],
                      ["Visibility", "100%"],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] p-4">
                        <div className="mono text-[0.6rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                          {label}
                        </div>
                        <div className="mt-2 serif text-[clamp(1.45rem,2.4vw,2rem)] leading-none tracking-[-0.04em] text-[var(--ink)]">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative h-full rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[0_16px_50px_rgba(16,24,40,0.06)] backdrop-blur-2xl md:p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(201,123,69,0.08),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(107,142,160,0.08),transparent_26%),linear-gradient(135deg,rgba(255,255,255,0.12),transparent_36%,transparent_72%,rgba(107,142,160,0.05))]" />
              <div className="relative flex items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
                <div>
                  <div className="mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    System implementation
                  </div>
                  <div className="mt-1 text-sm font-medium text-[var(--ink)]">
                    The fix the audit points to
                  </div>
                </div>
                <CheckCircle2 size={18} className="text-[var(--signal)]" />
              </div>

              <div className="relative mt-6 grid gap-3">
                {systemTiles.map(([title, detail], index) => (
                  <div key={title} className="rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface-strong)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                        0{index + 1}
                      </div>
                      <ArrowRight size={15} className="text-[var(--signal)]" />
                    </div>
                    <div className="mt-3 text-base font-semibold tracking-[-0.03em] text-[var(--ink)]">
                      {title}
                    </div>
                    <div className="mt-1 max-w-[26ch] text-sm leading-6 text-[var(--ink-muted)]">{detail}</div>
                  </div>
                ))}
              </div>

              <div className="relative mt-6 rounded-[1.55rem] border border-[rgba(43,155,104,0.16)] bg-[rgba(43,155,104,0.08)] p-5">
                <div className="flex items-start gap-3">
                  <ArrowRight size={18} className="mt-0.5 shrink-0 text-[var(--success)]" />
                  <div>
                    <div className="font-medium text-[var(--success)]">Projected impact</div>
                    <p className="mt-2 text-sm leading-6 text-[var(--ink-muted)]">
                      Faster response, cleaner handoffs, and higher booking rates from the same inbound demand.
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mt-6 flex items-center justify-between gap-3 rounded-[1.35rem] border border-[var(--line)] bg-[var(--surface)] p-4">
                <div>
                  <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Full audit
                  </div>
                  <div className="mt-1 text-sm text-[var(--ink-muted)]">Opens in Google Drive</div>
                </div>
                <Button asChild variant="secondary" size="sm">
                  <a href={auditDriveUrl} target="_blank" rel="noreferrer">
                    Open audit
                    <ArrowRight size={15} />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.28}>
          <div className="mt-12 flex flex-col items-start border-t border-[var(--line)] pt-8">
            <p className="mb-5 text-sm font-medium text-[var(--ink-muted)]">
              Open the full sample audit that shapes the process.
            </p>
            <Button asChild size="lg" className="rounded-full">
              <Link href="/audit">
                View full audit
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
