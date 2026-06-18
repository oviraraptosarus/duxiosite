"use client";

import type { CSSProperties, PointerEvent } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

type SignalScannerProps = {
  className?: string;
};

export function SignalScanner({ className }: SignalScannerProps) {
  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    event.currentTarget.style.setProperty("--scanner-x", `${x}%`);
    event.currentTarget.style.setProperty("--scanner-y", `${y}%`);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      style={
        {
          "--scanner-x": "72%",
          "--scanner-y": "24%",
        } as CSSProperties
      }
      className={cn(
        "scanner-shell group mx-auto max-w-[45rem] overflow-hidden rounded-[1.75rem] transition duration-300 will-change-transform",
        className
      )}
    >
      <div className="scanner-shell__overlay" />

      <div className="scanner-shell__hover" />

      <div className="scanner-shell__grid" />

      <div className="relative p-4 md:p-5">
        <div className="scanner-topbar flex items-center justify-between gap-4 rounded-[1.5rem] p-3.5 backdrop-blur transition duration-500">
          <div className="flex items-center gap-3">
            <Image
              src="/duxio-symbol.png"
              alt=""
              width={40}
              height={48}
              className="h-9 w-auto object-contain"
              priority
            />

            <div>
              <Image
                src="/duxio-wordmark.png"
                alt="Duxio"
                width={138}
                height={26}
                className="h-3.5 w-auto object-contain brightness-100"
                priority
              />

              <div className="mono mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                Lead capture system
              </div>
            </div>
          </div>

          <div className="rounded-full border border-[rgba(47,159,106,0.22)] bg-[rgba(47,159,106,0.08)] px-3 py-1 text-xs font-medium text-[var(--success)]">
            Online
          </div>
        </div>

        <div className="relative mt-4 grid grid-cols-8 grid-rows-3 gap-2">
          {Array.from({ length: 24 }).map((_, index) => (
            <div
              key={index}
              className="scanner-grid-cell relative min-h-8 rounded-2xl opacity-30"
            >
              <span
                className={cn(
                  "absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--signal)] opacity-40",
                  index % 7 === 0 && "scanner-dot"
                )}
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 mt-2 md:mt-8 grid gap-3 md:grid-cols-3">
          {[
            ["01", "Capture", "DM, form, call"],
            ["02", "Qualify", "Fit + urgency"],
            ["03", "Book", "Calendar + CRM"],
          ].map(([number, label, detail]) => (
            <div
              key={label}
              className="scanner-card rounded-[1.35rem] p-3 shadow-2xl backdrop-blur transition duration-300"
            >
              <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                {number}
              </div>

              <div className="mt-4 text-base font-semibold tracking-[-0.03em] text-[var(--ink)]">
                {label}
              </div>

              <div className="mt-1 text-xs leading-5 text-[var(--ink-subtle)]">
                {detail}
              </div>
            </div>
          ))}
        </div>

        <div className="scanner-window relative z-10 mt-3 rounded-[1.5rem] p-4 shadow-2xl backdrop-blur transition duration-500">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="mono text-[0.65rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                Response window
              </div>

              <div className="mt-2 text-lg font-semibold tracking-[-0.035em] text-[var(--ink)]">
                Reply before interest goes cold
              </div>
            </div>

            <div className="hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-right sm:block">
              <div className="serif text-2xl leading-none tracking-[-0.05em] text-[var(--signal)]">
                &lt;5m
              </div>

              <div className="mono mt-1 text-[0.56rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                Target reply
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scanner-beam absolute -left-1/3 -top-24 h-[140%] w-1/3 rotate-6" />
    </div>
  );
}
