"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/content";
import { ThemeToggle } from "@/components/theme/theme-toggle";

function DuxioMark() {
  return (
    <Link href="/" className="focus-visible-ring group flex items-center gap-3 rounded-full">
      <Image
        src="/duxio-symbol.png"
        alt=""
        width={40}
        height={48}
        className="h-10 w-auto object-contain drop-shadow-[0_10px_24px_rgba(15,23,42,0.12)] transition duration-300 group-hover:scale-[1.04]"
        priority
      />

      <span className="flex flex-col gap-1">
        <Image
          src="/duxio-wordmark.png"
          alt="Duxio"
          width={150}
          height={28}
          className="h-[1.05rem] w-auto object-contain brightness-100 contrast-100"
          priority
        />

        <span className="mono hidden text-[0.55rem] uppercase tracking-[0.22em] text-[var(--ink-subtle)] sm:block">
          Revenue systems
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[var(--header-bg)] shadow-[0_18px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
      <div className="container-shell flex h-[4.5rem] items-center justify-between gap-4">
        <DuxioMark />

        <nav className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 md:flex backdrop-blur-xl">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="focus-visible-ring rounded-full px-4 py-2 text-sm font-medium text-[var(--ink-muted)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/book">
              Book audit
              <ArrowUpRight size={15} />
            </Link>
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          />

          <div className="absolute left-0 right-0 top-full z-50 bg-[var(--header-bg)] backdrop-blur-2xl md:hidden shadow-[0_28px_80px_rgba(15,23,42,0.08)]">
            <nav className="container-shell flex flex-col gap-2 py-4">
              <div className="mb-2 flex items-center justify-end">
                <ThemeToggle compact />
              </div>

              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[var(--ink)] transition hover:bg-[var(--surface)]"
                >
                  {item.label}
                </Link>
              ))}

              <Button asChild className="mt-2">
                <Link href="/book" onClick={() => setMobileOpen(false)}>
                  Book audit
                  <ArrowUpRight size={15} />
                </Link>
              </Button>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
