"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs } from "@/lib/content";
import { cn } from "@/lib/cn";

export function FaqSection() {
  return (
    <section id="faq" className="relative py-16 md:py-24">
      <div className="container-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions before the first call."
          copy="Clarity before commitment: what Duxio is, what gets built first, and what we need from you."
          align="center"
        />

        <Accordion.Root
          type="single"
          collapsible
          className="mx-auto mt-8 max-w-3xl rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] backdrop-blur-2xl md:mt-12"
        >
          {faqs.map((item) => (
            <Accordion.Item
              key={item.question}
              value={item.question}
              className="border-b border-[var(--line)] last:border-b-0"
            >
              <Accordion.Header>
                <Accordion.Trigger
                  className={cn(
                    "group flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-base font-medium text-[var(--ink)] outline-none transition hover:bg-[var(--surface-strong)] md:px-6",
                    "focus-visible-ring"
                  )}
                >
                  {item.question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-[var(--ink-subtle)] transition group-data-[state=open]:rotate-180"
                  />
                </Accordion.Trigger>
              </Accordion.Header>

              <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                <p className="px-5 pb-5 text-sm leading-6 text-[var(--ink-muted)] md:px-6 md:leading-7">
                  {item.answer}
                </p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
