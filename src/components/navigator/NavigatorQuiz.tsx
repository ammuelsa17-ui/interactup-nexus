"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import {
  EngagementStyle,
  NavigatorGoal,
  NavigatorProfile,
  NavigatorRecommendation,
} from "@/types";
import { getRecommendations, NAVIGATOR_OPTIONS } from "@/lib/navigator";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function NavigatorQuiz() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [profile, setProfile] = useState<NavigatorProfile>("student");
  const [goal, setGoal] = useState<NavigatorGoal>("speaking");
  const [style, setStyle] = useState<EngagementStyle>("structured");
  const [results, setResults] = useState<NavigatorRecommendation[]>([]);

  function handleSelectProfile(nextProfile: NavigatorProfile) {
    setProfile(nextProfile);
    if (nextProfile === "company") {
      setGoal("brand-partnership");
      setStyle("hands-on");
    } else if (nextProfile === "founder" && goal === "brand-partnership") {
      setGoal("startup");
    }
  }

  function handleShowResults() {
    setResults(getRecommendations(profile, goal, style));
    setStep(4);
  }

  function handleReset() {
    setStep(1);
    setResults([]);
  }

  const isPartnerProfile = profile === "company" || profile === "college";

  return (
    <div className="overflow-hidden rounded-[20px] border border-[#E2DDD3] bg-[#F8F6F1] p-6 text-[#1C1E1C] sm:p-8 lg:p-10">
      {/* Progress bar & header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2DDD3] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
            <Sparkles className="h-3.5 w-3.5 text-[#C98A2E]" />
            Nexus Navigator • Rule-Based Matcher
          </div>
          <h3 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#1A3C34] sm:text-3xl">
            {step === 1 && "Which pathway describes you best?"}
            {step === 2 && "What outcome matters most right now?"}
            {step === 3 && "Which format fits how you prefer to engage?"}
            {step === 4 && "Your top 3 matching InteractUp initiatives"}
          </h3>
        </div>

        {step < 4 ? (
          <span className="rounded-full border border-[#C9C3B6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A3C34]">
            Step {step} of 3
          </span>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9C3B6] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9C3B6] bg-white px-4 py-1.5 text-xs font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </button>
          </div>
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
                i <= step ? "bg-[#1A3C34]" : "bg-[#E2DDD3]"
              )}
            />
          ))}
        </div>
      )}

      {/* Step 1: Five audiences */}
      {step === 1 && (
        <div className="animate-fade-up mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {NAVIGATOR_OPTIONS.profiles.map((item) => {
            const selected = profile === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectProfile(item.id)}
                className={cn(
                  "flex flex-col items-start rounded-[16px] border p-5 text-left transition-all duration-150",
                  selected
                    ? "border-[#1A3C34] bg-[#EAF0EC]"
                    : "border-[#E2DDD3] bg-white hover:border-[#C98A2E]"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-base font-semibold text-[#1A3C34]">
                    {item.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1A3C34]" />
                  )}
                </div>
                <span className="mt-1.5 text-sm leading-relaxed text-[#525B56]">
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
                    ? "border-[#1A3C34] bg-[#EAF0EC]"
                    : "border-[#E2DDD3] bg-white hover:border-[#C98A2E]"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#1A3C34]">
                    {item.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1A3C34]" />
                  )}
                </div>
                <span className="mt-1.5 text-xs leading-relaxed text-[#525B56]">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 3: Engagement style (no unverified hours) */}
      {step === 3 && (
        <div className="animate-fade-up mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {NAVIGATOR_OPTIONS.styles.map((item) => {
            const selected = style === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStyle(item.id)}
                className={cn(
                  "flex flex-col items-start rounded-[16px] border p-5 text-left transition-all duration-150",
                  selected
                    ? "border-[#1A3C34] bg-[#EAF0EC]"
                    : "border-[#E2DDD3] bg-white hover:border-[#C98A2E]"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="text-base font-semibold text-[#1A3C34]">
                    {item.label}
                  </span>
                  {selected && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1A3C34]" />
                  )}
                </div>
                <span className="mt-1.5 text-sm leading-relaxed text-[#525B56]">
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Step 4: Recommendations with transparent reasons + direct action */}
      {step === 4 && (
        <div className="animate-fade-up mt-7">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {results.map(({ initiative, reasons }, index) => (
              <div
                key={initiative.id}
                className="flex flex-col rounded-[16px] border border-[#E2DDD3] bg-white p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={index === 0 ? "navy" : "light"}>
                    {index === 0 ? "Best Match" : `Match #${index + 1}`}
                  </Badge>
                  <span className="truncate text-[11px] font-medium text-[#666F69]">
                    {initiative.category}
                  </span>
                </div>
                <h4 className="mt-4 font-serif text-lg font-semibold text-[#1A3C34]">
                  {initiative.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#525B56]">
                  {initiative.shortTagline}
                </p>

                <div className="mt-4 flex-1 rounded-xl border border-[#E2DDD3] bg-[#F8F6F1] p-3.5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8C5C14]">
                    Why this matches
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#1C1E1C]">
                    {reasons.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C98A2E]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/programs/${initiative.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A3C34] transition-colors hover:text-[#8C5C14]"
                  >
                    View details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {isPartnerProfile ? (
                    <Link
                      href="/contact"
                      className="text-xs font-semibold text-[#8C5C14] hover:underline"
                    >
                      Enquire
                    </Link>
                  ) : (
                    <a
                      href={OFFICIAL_LINKS.whatsappCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C5C14] hover:underline"
                    >
                      Join community
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DDD3] pt-5">
            <p className="text-xs text-[#525B56]">
              Matched deterministically from audience, goal, and engagement
              format tags across all 13 official initiatives.
            </p>
            <Button
              href={
                isPartnerProfile
                  ? "/contact"
                  : OFFICIAL_LINKS.whatsappCommunity
              }
              external={!isPartnerProfile}
              variant="primary"
              size="sm"
            >
              {isPartnerProfile
                ? "Prepare Partnership Enquiry"
                : "Join Official Community"}
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Footer navigation controls */}
      {step < 4 && (
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E2DDD3] pt-6">
          <Button
            type="button"
            variant="secondary"
            size="md"
            disabled={step === 1}
            onClick={() =>
              setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : 1))
            }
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
