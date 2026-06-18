"use client";

import { useMemo, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scorecardQuestions } from "@/lib/content";
import { cn } from "@/lib/cn";

type Answers = Record<string, number>;

// The underlying cosmic rules governing the score's manifestation
function getResult(score: number) {
  if (score <= 3) {
    return {
      severity: "Critical",
      priority: "★★★★★",
      issue: "Lead response and follow-up",
      impact: "Immediate Attention",
      recommendation: "Lead Capture & Response Automation",
      detail:
        "Your business is likely relying on manual follow-up, inconsistent response times, and disconnected communication. Leads are entering the business but some are not making it to booked conversations.",
    };
  }

  if (score <= 7) {
    return {
      severity: "Moderate",
      priority: "★★★★☆",
      issue: "Pipeline orchestration",
      impact: "Meaningful Revenue Loss",
      recommendation: "Pipeline & Workflow Automation",
      detail:
        "You already have demand entering the business, but the systems between lead capture, qualification, and booking are creating friction and unnecessary drop-off.",
    };
  }

  return {
    severity: "Low",
    priority: "★★☆☆☆",
    issue: "Optimization opportunity",
    impact: "Optimization Opportunity",
    recommendation: "Telemetry & Reactivation Systems",
    detail:
      "Core systems appear healthy. The highest leverage opportunity is deeper attribution, reactivation loops, reporting, and operational optimization.",
  };
}

export function ScorecardClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);

  const current = scorecardQuestions[step];

  const total = useMemo(
    () => Object.values(answers).reduce((sum, value) => sum + value, 0),
    [answers]
  );

  const result = getResult(total);

  const isComplete =
    Object.keys(answers).length === scorecardQuestions.length;

  async function submitResult() {
    setSubmitted(true);

    await fetch("/api/scorecard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        score: total,
        answers,
        result: result.severity,
        source: "site_scorecard",
      }),
    }).catch(() => undefined);
  }

  if (submitted) {
    return (
      <div className="panel rounded-[2rem] p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[190px_1fr] lg:items-start">
          <div className={cn(
            "grid aspect-square place-items-center rounded-[2rem] border bg-[var(--surface-muted)]",
            result.severity === "Critical" && "border-red-500/20",
            result.severity === "Moderate" && "border-yellow-500/20",
            result.severity === "Low" && "border-green-500/20"
          )}>
            <div className="text-center">
              <div className="serif text-4xl md:text-5xl leading-none tracking-[-0.06em] text-[var(--ink)]">
                {total}
              </div>
              <div className="mono mt-2 text-[0.68rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                Leak Score
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--signal)]">
                Leak Severity
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div
                  className={cn(
                    "inline-flex rounded-full px-4 py-2 text-sm font-medium",
                    result.severity === "Critical" &&
                      "bg-red-500/10 text-red-300 border border-red-500/20",
                    result.severity === "Moderate" &&
                      "bg-yellow-500/10 text-yellow-300 border border-yellow-500/20",
                    result.severity === "Low" &&
                      "bg-green-500/10 text-green-300 border border-green-500/20"
                  )}
                >
                  {result.severity}
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
                  <span className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                    Priority
                  </span>
                  <span className="text-[var(--signal)] tracking-[0.1em] text-sm">
                    {result.priority}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  Primary failure point
                </div>
                <div className="mt-2 font-medium text-[var(--ink)]">
                  {result.issue}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
                <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                  Revenue risk
                </div>
                <div className="mt-2 font-medium text-[var(--ink)]">
                  {result.impact}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[rgba(244,209,155,0.18)] bg-[rgba(244,209,155,0.05)] p-4">
              <div className="mono text-[0.62rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
                Highest-leverage fix
              </div>
              <div className="mt-2 font-medium text-[var(--ink)]">
                {result.recommendation}
              </div>
            </div>

            <p className="text-base leading-8 text-[var(--ink-muted)]">
              {result.detail}
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="w-full sm:w-auto">
                <a href="#book">
                  {result.severity === "Low"
                    ? "Explore Optimization Opportunities"
                    : "Get My Revenue Audit"}
                  <ArrowRight size={16} />
                </a>
              </Button>

              <Button
                type="button"
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={() => {
                  setStep(0);
                  setAnswers({});
                  setSubmitted(false);
                }}
              >
                <RotateCcw size={16} />
                Run again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel rounded-[2rem] p-6 md:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <div className="mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
            Question {step + 1} of {scorecardQuestions.length}
          </div>

          <div className="serif text-2xl md:text-3xl tracking-[-0.04em] text-[var(--ink)]">
            {total}/10
          </div>
        </div>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
          <div
            className="h-full rounded-full bg-[var(--signal)] transition-all duration-500"
            style={{
              width: `${((step + 1) / scorecardQuestions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <h3 className="text-balance text-xl font-semibold leading-7 tracking-[-0.03em] text-[var(--ink)] md:text-2xl">
        {current.question}
      </h3>

      <div className="mt-8 grid gap-3">
        {current.options.map((option) => {
          const selected = answers[current.id] === option.score;

          return (
            <button
              key={option.label}
              type="button"
              onClick={() =>
                setAnswers((value) => ({
                  ...value,
                  [current.id]: option.score,
                }))
              }
              className={cn("focus-visible-ring liquid-button liquid-choice group rounded-2xl p-5 text-left text-sm leading-6 text-[var(--ink-muted)] md:p-4")}
              data-selected={selected}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          className="w-full sm:w-auto"
          disabled={step === 0}
          onClick={() => setStep((value) => Math.max(0, value - 1))}
        >
          Back
        </Button>

        {step < scorecardQuestions.length - 1 ? (
          <Button
            type="button"
            className="w-full sm:w-auto"
            disabled={answers[current.id] === undefined}
            onClick={() =>
              setStep((value) =>
                Math.min(scorecardQuestions.length - 1, value + 1)
              )
            }
          >
            Next
            <ArrowRight size={16} />
          </Button>
        ) : (
          <Button
            type="button"
            className="w-full sm:w-auto"
            disabled={!isComplete}
            onClick={submitResult}
          >
            See diagnosis
            <ArrowRight size={16} />
          </Button>
        )}
      </div>
    </div>
  );
}
