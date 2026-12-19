"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, RotateCcw, Sparkles, CheckCircle2 } from "lucide-react";
import {
  NavigatorAvailability,
  NavigatorGoal,
  NavigatorProfile,
  NavigatorRecommendation,
} from "@/types";
import { getRecommendations, NAVIGATOR_OPTIONS } from "@/lib/navigator";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function NavigatorQuiz() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [profile, setProfile] = useState<NavigatorProfile>("student");
  const [goal, setGoal] = useState<NavigatorGoal>("speaking");
  const [availability, setAvailability] = useState<NavigatorAvailability>("medium");
  const [results, setResults] = useState<NavigatorRecommendation[]>([]);

  function handleShowResults() {
    setResults(getRecommendations(profile, goal, availability));
    setStep(4);
  }

  function handleReset() {
    setStep(1);
    setResults([]);
  }

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#101828] p-6 text-white sm:p-8 lg:p-10">
      {/* Progress bar & header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F36B]">
            <Sparkles className="h-3.5 w-3.5" />
            Nexus Navigator • Rule-Based Matcher
          </div>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {step === 1 && "Who are you joining as?"}
            {step === 2 && "What is your primary goal?"}
            {step === 3 && "How much time can you commit weekly?"}
            {step === 4 && "Your top 3 matching InteractUp initiatives"}
          </h3>
        </div>

        {step < 4 ? (
          <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300">
            Step {step} of 3
          </span>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C8F36B] hover:text-[#C8F36B]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake
          </button>
        )}
      </div>

      {/* Step progress indicator */}
      {step < 4 && (
        <div className="mt-6 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={cn(
                "h-1.5 rounded-full transition-colors duration-200",
                i <= step ? "bg-[#C8F36B]" : "bg-white/10"
              )}
            />
          ))}
        </div>
      )}

      {/* Step 1: Profile */}
      {step === 1 && (
        <div className="animate-fade-up mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {NAVIGATOR_OPTIONS.profiles.map((item) => {
            const selected = profile === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setProfile(item.id)}
                className={cn(
                  "flex flex-col items-start rounded-[16px] border p-5 text-left transition-all duration-150",
                  selected
                    ? "border-[#C8F36B] bg-[#C8F36B]/10"
                    : "border-white/15 bg-white/[0.03] hover:border-white/30"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-base font-semibold text-white">
                    {item.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-5 w-5 text-[#C8F36B]" />
                  )}
                </div>
                <span className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 2: Goal */}
      {step === 2 && (
        <div className="animate-fade-up mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {NAVIGATOR_OPTIONS.goals.map((item) => {
            const selected = goal === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setGoal(item.id)}
                className={cn(
                  "flex flex-col items-start rounded-[16px] border p-5 text-left transition-all duration-150",
                  selected
                    ? "border-[#C8F36B] bg-[#C8F36B]/10"
                    : "border-white/15 bg-white/[0.03] hover:border-white/30"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">
                    {item.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8F36B]" />
                  )}
                </div>
                <span className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 3: Availability */}
      {step === 3 && (
        <div className="animate-fade-up mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {NAVIGATOR_OPTIONS.availability.map((item) => {
            const selected = availability === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setAvailability(item.id)}
                className={cn(
                  "flex flex-col items-start rounded-[16px] border p-5 text-left transition-all duration-150",
                  selected
                    ? "border-[#C8F36B] bg-[#C8F36B]/10"
                    : "border-white/15 bg-white/[0.03] hover:border-white/30"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-base font-semibold text-white">
                    {item.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-5 w-5 text-[#C8F36B]" />
                  )}
                </div>
                <span className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 4: Recommendations */}
      {step === 4 && (
        <div className="animate-fade-up mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {results.map(({ initiative, reason }, index) => (
            <div
              key={initiative.id}
              className="flex flex-col rounded-[18px] border border-white/15 bg-white/[0.04] p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant={index === 0 ? "lime" : "dark"}>
                  {index === 0 ? "Top Match" : `Match #${index + 1}`}
                </Badge>
                <span className="text-[11px] font-medium text-slate-400">
                  {initiative.format}
                </span>
              </div>
              <h4 className="mt-4 text-lg font-semibold text-white">
                {initiative.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {initiative.shortTagline}
              </p>
              <p className="mt-3 flex-1 rounded-xl border border-white/10 bg-[#0B1220] p-3 text-xs leading-relaxed text-[#C8F36B]">
                {reason}
              </p>
              <Link
                href={`/programs/${initiative.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#C8F36B]"
              >
                Explore initiative
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Footer navigation controls */}
      {step < 4 && (
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          <Button
            type="button"
            variant="outlineLight"
            size="md"
            disabled={step === 1}
            onClick={() => setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : 1))}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          {step < 3 ? (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setStep((prev) => ((prev + 1) as 1 | 2 | 3))}
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleShowResults}
            >
              Show my 3 matches
              <Sparkles className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
