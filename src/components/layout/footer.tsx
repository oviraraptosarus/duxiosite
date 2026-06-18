import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { navItems, contactEmail, auditDriveUrl } from "@/lib/content";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="pb-12 pt-4 md:pb-16 md:pt-6">
      <div className="container-shell flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <Image src="/duxio-symbol.png" alt="" width={44} height={52} className="h-11 w-auto object-contain" />
            <Image
              src="/duxio-wordmark.png"
              alt="Duxio"
              width={154}
              height={29}
              className="h-[1.1rem] w-auto object-contain brightness-100 contrast-100"
            />
          </div>

          <p className="mt-2 max-w-md text-sm leading-6 text-[var(--ink-subtle)]">
            Revenue infrastructure for businesses that already have attention and need the system that turns it into booked work.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="secondary" size="sm">
              <a href={auditDriveUrl} target="_blank" rel="noreferrer">
                Open sample audit
                <ArrowUpRight size={15} />
              </a>
            </Button>
            <Button asChild variant="secondary" size="sm">
              <a href={`mailto:${contactEmail}`}>
                Email Duxio
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--ink-subtle)] lg:justify-center">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--ink)]">
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href="https://www.instagram.com/duxio.ai/"
          aria-label="Instagram"
          className="grid size-10 place-items-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-subtle)] transition hover:border-[var(--line-strong)] hover:bg-[var(--surface-strong)] hover:text-[var(--ink)]"
        >
          <MessageCircle size={18} />
        </a>
      </div>

      <div className="container-shell mt-8 text-xs text-[var(--ink-faint)]">
        © 2026 Duxio. Built for faster capture, cleaner handoffs, and less revenue leakage.
      </div>
    </footer>
  );
}
