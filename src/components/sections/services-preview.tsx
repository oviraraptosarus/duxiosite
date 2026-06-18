import Link from "next/link";
import { ArrowRight, CheckCircle2, CircleDashed, DatabaseZap, TimerReset } from "lucide-react";
import { Button } from "@/components/ui/button";
import { homePillars } from "@/lib/content";

const icons = [CircleDashed, TimerReset, DatabaseZap];
const accent = ["var(--copper-2)", "var(--ice)", "var(--success)"];

export function ServicesPreviewSection() {
  return (
    <section id="services" className="relative py-20 md:py-24">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mono mb-4 text-[0.68rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
              Services
            </div>
            <h2 className="serif text-balance text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.055em] text-[var(--ink)]">
              Three systems. No clutter.
            </h2>
            <p className="mt-4 max-w-2xl text-[0.98rem] leading-7 text-[var(--ink-muted)]">
              Capture demand, keep the pipeline moving, and make visibility automatic.
            </p>
          </div>

          <Button asChild variant="secondary" size="lg" className="rounded-full">
            <Link href="/services">
              View services
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {homePillars.map((pillar, index) => {
            const Icon = icons[index];
            return (
              <div
                key={pillar.title}
                className="panel group relative overflow-hidden rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:bg-[var(--surface-strong)]"
              >
                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 [background:radial-gradient(circle_at_18%_0%,rgba(201,123,69,0.08),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.12),transparent_26%,transparent_74%,rgba(107,142,160,0.05))]" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] p-3 text-[var(--signal)] shadow-[0_10px_26px_rgba(16,24,40,0.04)]">
                    <Icon size={18} />
                  </div>
                  <div className="rounded-full border border-[var(--line)] bg-[var(--surface-strong)] px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                    Pillar 0{index + 1}
                  </div>
                </div>

                <div className="relative mt-8 h-px w-full bg-[linear-gradient(90deg,transparent,var(--line-strong),transparent)]" />
                <div className="relative mt-6 mono text-[0.65rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                  {pillar.title}
                </div>
                <p className="relative mt-4 text-sm leading-7 text-[var(--ink-muted)]">
                  {pillar.detail}
                </p>
                <div className="relative mt-5 flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                  <CheckCircle2 size={16} style={{ color: accent[index] }} />
                  Built for service businesses
                </div>

                <div className="relative mt-6 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: index === 0 ? "68%" : index === 1 ? "76%" : "82%",
                      background: `linear-gradient(90deg, ${accent[index]}, var(--success))`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
