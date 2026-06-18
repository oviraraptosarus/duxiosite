import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type InlineCTAProps = {
  eyebrow: string;
  title: string;
  copy: string;
  cta: string;
  href: string;
};

export function InlineCTA({ eyebrow, title, copy, cta, href }: InlineCTAProps) {
  return (
    <section className="py-8 md:py-10">
      <div className="container-shell">
        <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_18px_60px_rgba(16,24,40,0.06)] backdrop-blur-2xl md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mono mb-3 text-[0.68rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)]">
                {eyebrow}
              </div>
              <h3 className="serif text-2xl leading-tight tracking-[-0.04em] text-[var(--ink)] md:text-3xl">
                {title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--ink-muted)] md:text-base">
                {copy}
              </p>
            </div>

            <Button asChild size="lg" className="rounded-full">
              <Link href={href}>
                {cta}
                <ArrowRight size={16} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
