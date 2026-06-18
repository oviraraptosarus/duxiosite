"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xlgkonnz";
const STORAGE_KEY = "duxio_exit_widget_seen";

const checklistItems = [
  "Check response speed",
  "Check missed calls and DMs",
  "Check follow-up coverage",
  "Check booking friction",
];

export function ExitIntentWidget() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (window.sessionStorage.getItem(STORAGE_KEY)) return;

    let fired = false;
    let inactivityTimer: number | undefined;
    const observedSections = new Set<Element>();

    const show = () => {
      if (fired) return;
      fired = true;
      window.sessionStorage.setItem(STORAGE_KEY, "true");
      setOpen(true);
    };

    const armInactivityTimer = () => {
      if (inactivityTimer) window.clearTimeout(inactivityTimer);
      inactivityTimer = window.setTimeout(show, 38_000);
    };

    const onActivity = () => armInactivityTimer();

    const onMouseLeave = (event: MouseEvent) => {
      if (window.innerWidth > 768 && event.clientY <= 6) show();
    };

    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.25) {
        window.setTimeout(show, 900);
      }
    };

    armInactivityTimer();

    document.addEventListener("pointerdown", onActivity, { passive: true });
    document.addEventListener("keydown", onActivity);
    document.addEventListener("mousemove", onActivity, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observedSections.add(entry.target);
          }
        }

        if (observedSections.size >= 3) {
          show();
        }
      },
      { threshold: 0.55 }
    );

    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));

    return () => {
      if (inactivityTimer) window.clearTimeout(inactivityTimer);
      document.removeEventListener("pointerdown", onActivity);
      document.removeEventListener("keydown", onActivity);
      document.removeEventListener("mousemove", onActivity);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", onMouseLeave);
      observer.disconnect();
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("_subject", "Duxio exit-intent lead");
    formData.set("source", "exit_intent_widget");

    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
    }).catch(() => undefined);

    setSubmitting(false);
    if (response?.ok) {
      setSent(true);
      form.reset();
    } else {
      setError("Could not send right now. Please try again in a moment.");
    }
  }

  if (!open) return null;

  return (
    <div className="lead-modal-backdrop fixed inset-0 z-[80] grid place-items-center px-4">
      <div className="lead-modal-shell premium-ring relative w-full max-w-[34rem] overflow-hidden rounded-[2rem] p-6 pt-20 md:p-8 md:pt-24">
        <div className="lead-modal-sheen absolute inset-0 -z-10" />
        <Button
          type="button"
          variant="secondary"
          size="icon"
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="lead-modal-dismiss absolute right-5 top-5 z-20 !text-[var(--ink-subtle)]"
        >
          <X size={18} />
        </Button>

        {sent ? (
          <div>
            <CheckCircle2 className="text-[var(--success)]" size={28} />
            <h2 className="serif mt-5 text-3xl leading-tight tracking-[-0.04em] text-[var(--ink)]">Sent. Check your inbox soon.</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--ink-muted)]">
              We will send a short breakdown of the most likely revenue leaks and what to fix first.
            </p>
            <Button type="button" className="mt-7" onClick={() => setOpen(false)}>
              Back to site
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <div className="mono text-[0.66rem] uppercase tracking-[0.22em] text-[var(--signal)]">Before you go</div>
            <h2 className="serif mt-4 text-3xl leading-tight tracking-[-0.04em] text-[var(--ink)] md:text-4xl">
              Want the leak checklist?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--ink-muted)]">
              Leave your email and we will send a concise breakdown of the revenue leaks most businesses miss first.
            </p>

            <ul className="lead-modal-checklist mt-5 grid gap-2 rounded-[1.5rem] p-4 text-sm text-[var(--ink)]">
              {checklistItems.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="inline-flex size-5 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface-strong)] text-[var(--success)]">
                    <CheckCircle2 size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
              <Input name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
              <Button type="submit" disabled={submitting}>
                {submitting ? "Sending" : "Send it"}
                <ArrowRight size={16} />
              </Button>
            </div>
            {error ? <p className="mt-3 text-sm text-[var(--danger)]">{error}</p> : null}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-4 w-full text-center text-xs text-[var(--ink-subtle)] transition hover:text-[var(--ink-muted)]"
            >
              No thanks, I will keep browsing.
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
