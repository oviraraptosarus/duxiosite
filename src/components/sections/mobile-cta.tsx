"use client";

import { ArrowRight } from "lucide-react";

export function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 px-4 md:hidden">
      <a
        href="#scorecard"
        className="
          liquid-button group
          flex
          h-14
          items-center
          justify-center
          gap-2
          rounded-2xl
          border
          border-[var(--button-glass-border)]
          bg-[linear-gradient(180deg,var(--button-glass-bg-secondary),var(--button-glass-bg-secondary-2))]
          backdrop-blur-xl
          shadow-[var(--button-glass-shadow-secondary)]
          transition-all
          duration-300
          hover:border-[var(--button-glass-border-hover)]
          hover:bg-[linear-gradient(180deg,var(--button-glass-bg-secondary-hover),var(--button-glass-bg-secondary-2-hover))]
          hover:shadow-[var(--button-glass-shadow-hover)]
          active:scale-[0.98]
        "
      >
        <span className="font-medium text-[var(--ink)]">
          Find My Biggest Leak
        </span>

        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
    </div>
  );
}
