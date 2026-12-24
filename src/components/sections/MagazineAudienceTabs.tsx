"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCE_PATHWAYS } from "@/data/audiences";
import { Audience } from "@/types";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ORDERED_IDS: Audience[] = [
  "student",
  "college",
  "company",
  "professional",
  "founder",
];

export function MagazineAudienceTabs() {
  const ordered = ORDERED_IDS.map((id) =>
    AUDIENCE_PATHWAYS.find((p) => p.id === id)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [activeId, setActiveId] = useState<Audience>("student");
  const active = ordered.find((p) => p.id === activeId) ?? ordered[0];

  return (
    <div className="overflow-hidden rounded-md border border-[#E2DDD3] bg-white">
      <div
        role="tablist"
        aria-label="Choose a stakeholder pathway"
        className="grid grid-cols-1 divide-y divide-[#E2DDD3] border-b border-[#E2DDD3] bg-[#F8F6F1] sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
      >
        {ordered.map((pathway, idx) => {
          const isSelected = pathway.id === activeId;
          return (
            <button
              key={pathway.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(pathway.id)}
              className={cn(
                "px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8C5C14]",
                isSelected
                  ? "bg-white text-[#1A3C34] shadow-[inset_0_-2px_0_#C98A2E]"
                  : "text-[#525B56] hover:bg-white/70 hover:text-[#1A3C34]"
              )}
            >
              <span className="block text-[10px] font-bold tracking-[0.14em] text-[#8C5C14]">
                0{idx + 1}
              </span>
              <span
                className={cn(
                  "mt-0.5 block text-xs sm:text-[13px]",
                  isSelected ? "font-semibold" : "font-medium"
                )}
              >
                {pathway.id === "company" ? "Corporate Partners" : pathway.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <h3 className="font-serif text-2xl font-semibold text-[#1A3C34]">
            {active.title}
          </h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#525B56] sm:text-[15px]">
            {active.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Button href={active.href} variant="primary" size="md">
              {active.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Link
              href="/#navigator"
              className="text-xs font-semibold text-[#1A3C34] underline decoration-[#C98A2E] decoration-2 underline-offset-4 hover:text-[#8C5C14]"
            >
              Run 3-Step Navigator →
            </Link>
          </div>
        </div>

        <ul className="space-y-2 border-t border-[#E2DDD3] pt-5 text-sm text-[#1C1E1C] lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          {active.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C98A2E]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
