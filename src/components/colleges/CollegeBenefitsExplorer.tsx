"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COLLEGE_BENEFITS } from "@/data/phase3";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function CollegeBenefitsExplorer() {
  const [activeId, setActiveId] = useState(COLLEGE_BENEFITS[0].id);
  const active =
    COLLEGE_BENEFITS.find((item) => item.id === activeId) ?? COLLEGE_BENEFITS[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Interactive 7-step timeline list */}
      <div
        className="space-y-2.5 lg:col-span-7"
        role="tablist"
        aria-label="Seven college partnership benefits"
      >
        {COLLEGE_BENEFITS.map((benefit) => {
          const isSelected = benefit.id === activeId;
          return (
            <button
              key={benefit.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(benefit.id)}
              className={cn(
                "flex w-full items-start gap-4 rounded-[18px] border p-4 text-left transition-all duration-150 sm:p-5",
                isSelected
                  ? "border-[#101828] bg-[#101828] text-white shadow-sm"
                  : "border-[#E4E7EC] bg-white text-[#101828] hover:border-[#7167E8]/60"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-11 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                  isSelected
                    ? "bg-[#C8F36B] text-[#101828]"
                    : "bg-[#F6F7F2] text-[#7167E8]"
                )}
              >
                {benefit.step}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold sm:text-base">
                    {benefit.title}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      isSelected
                        ? "bg-white/10 text-[#C8F36B]"
                        : "bg-[#F6F7F2] text-[#667085]"
                    )}
                  >
                    {benefit.tag}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-1 text-xs leading-relaxed sm:text-sm",
                    isSelected ? "text-slate-300" : "text-[#667085]"
                  )}
                >
                  {benefit.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected benefit detail card */}
      <aside className="lg:col-span-5">
        <div className="sticky top-24 rounded-[24px] border border-[#E4E7EC] bg-[#F6F7F2] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="violet">Benefit {active.step} of 07</Badge>
            <span className="text-xs font-semibold text-[#667085]">
              {active.tag}
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#101828]">
            {active.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#667085] sm:text-base">
            {active.detail}
          </p>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#E4E7EC] bg-white p-4 text-xs leading-relaxed text-[#101828]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7167E8]" />
            <span>
              Available to discuss directly with institutional leadership and
              student councils during partner onboarding.
            </span>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Button href="/contact" variant="primary" size="md" className="w-full">
              Prepare Institutional Enquiry
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/launchpad" variant="secondary" size="md" className="w-full">
              View Startup &amp; Learning Hub
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
