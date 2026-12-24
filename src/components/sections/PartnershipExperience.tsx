"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import {
  EditorialVisual,
  EditorialVisualVariant,
} from "@/components/ui/EditorialVisual";
import { CHAPTER_JOURNEY } from "@/data/institutional";
import { PARTNER_CAPABILITIES } from "@/data/impact";
import { OFFICIAL_MEDIA_PATHS, resolveOfficialImageEntry } from "@/lib/media";
import { cn } from "@/lib/utils";

type PartnerView = "college" | "corporate";

const BOARD_DATA: Record<
  PartnerView,
  {
    src: string;
    fallbackVariant: EditorialVisualVariant;
    mediaLabel: string;
    mediaCaption: string;
    ctaLabel: string;
    ctaHref: string;
    steps: { tag: string; title: string; detail: string }[];
  }
> = {
  college: {
    src: OFFICIAL_MEDIA_PATHS.partnerships.collegeChapter,
    fallbackVariant: "college-chapter",
    mediaLabel: "Campus Immersion & Student Council",
    mediaCaption: "Structured campus chapters and institutional calendars.",
    ctaLabel: "Open College Portal & Brief",
    ctaHref: "/colleges#chapter-enquiry",
    steps: [
      {
        tag: "Step 01",
        title: "Express Interest",
        detail: "Institutional enquiry via the dedicated College Portal.",
      },
      {
        tag: "Step 02",
        title: "Align Calendar",
        detail: "Cohort focus, academic exam windows & preferred formats.",
      },
      {
        tag: "Step 03",
        title: "Launch Chapter",
        detail: "Approve charter terms & brief student chapter leads.",
      },
      {
        tag: "Step 04",
        title: "Execute & Review",
        detail: "Deliver showcases & share end-of-cycle summaries.",
      },
    ],
  },
  corporate: {
    src: OFFICIAL_MEDIA_PATHS.partnerships.corporateCollaboration,
    fallbackVariant: "corporate-collab",
    mediaLabel: "Field Audits & Brand Activations",
    mediaCaption: "Coordinated audits, research, and campus brand collaborations.",
    ctaLabel: "Prepare Corporate Brief",
    ctaHref: "/partners#corporate-enquiry",
    steps: [
      {
        tag: "Track 01",
        title: "Mystery Audits",
        detail: "Discreet service-consistency field checks across locations.",
      },
      {
        tag: "Track 02",
        title: "Asset & Stock",
        detail: "Structured physical verification & inventory reconciliation.",
      },
      {
        tag: "Track 03",
        title: "Youth Research",
        detail: "Consent-based surveys & first-hand campus perspectives.",
      },
      {
        tag: "Track 04",
        title: "Activations",
        detail: "Competitions, workshops & co-branded student sprints.",
      },
    ],
  },
};

export function PartnershipExperience() {
  const [view, setView] = useState<PartnerView>("college");
  const current = BOARD_DATA[view];
  const currentOrientation = resolveOfficialImageEntry(current.src)?.meta?.orientation;

  return (
    <div className="space-y-12">
      {/* Concept B: Interactive College vs. Corporate Toggle Board */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <p className="text-sm text-[#525B56]">
            Switch between institutional chapter onboarding and corporate
            execution tracks.
          </p>
          <div
            className="inline-flex w-fit overflow-hidden rounded-md border border-[#C9C3B6] bg-[#F8F6F1]"
            role="tablist"
            aria-label="Partnership framework view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === "college"}
              onClick={() => setView("college")}
              className={cn(
                "px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 sm:text-[13px]",
                view === "college"
                  ? "bg-[#1A3C34] text-white"
                  : "text-[#525B56] hover:text-[#1A3C34]"
              )}
            >
              For Colleges
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === "corporate"}
              onClick={() => setView("corporate")}
              className={cn(
                "px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 sm:text-[13px]",
                view === "corporate"
                  ? "bg-[#1A3C34] text-white"
                  : "text-[#525B56] hover:text-[#1A3C34]"
              )}
            >
              For Corporate Brands
            </button>
          </div>
        </div>

        <div
          role="tabpanel"
          className="mt-5 grid grid-cols-1 items-center gap-6 rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-5 sm:p-7 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div
              className={cn(
                "mx-auto w-full",
                currentOrientation === "portrait" && "max-w-[300px]",
                currentOrientation === "square" && "max-w-[340px]"
              )}
            >
              <OfficialMediaSlot
                kind="photo"
                aspect="4/3"
                fit="auto"
                src={current.src}
                fallbackVisual={<EditorialVisual variant={current.fallbackVariant} />}
                alt={current.mediaLabel}
                label={current.mediaLabel}
                caption={current.mediaCaption}
                className="bg-white"
              />
            </div>
            <div className="mt-4">
              <Button href={current.ctaHref} variant="primary" size="md">
                {current.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {current.steps.map((step, idx) => (
              <div
                key={step.title}
                className={cn(
                  "rounded-md border border-[#E2DDD3] border-t-2 bg-white p-4 sm:p-5",
                  idx === 0 ? "border-t-[#C98A2E]" : "border-t-[#1A3C34]"
                )}
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
                  {step.tag}
                </span>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#1A3C34]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Concept A: 7-Step Horizontal Gradient Campus Chapter Timeline */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
            <span
              className="inline-block h-[2px] w-5 bg-[#C98A2E]"
              aria-hidden="true"
            />
            Proposed 7-Step Campus Chapter Journey
          </p>
          <span className="text-[11px] text-[#666F69]">
            Flagged for final confirmation with InteractUp leadership
          </span>
        </div>

        <div className="relative mt-6">
          {/* Desktop horizontal Ochre -> Forest gradient rule */}
          <div
            className="hidden h-[2px] lg:absolute lg:left-4 lg:right-4 lg:top-[15px] lg:block"
            style={{
              background: "linear-gradient(90deg, #C98A2E 0%, #1A3C34 100%)",
            }}
            aria-hidden="true"
          />
          {/* Mobile vertical Ochre -> Forest gradient rule */}
          <div
            className="absolute bottom-4 left-[14px] top-4 w-[2px] lg:hidden"
            style={{
              background: "linear-gradient(180deg, #C98A2E 0%, #1A3C34 100%)",
            }}
            aria-hidden="true"
          />

          <ol className="relative grid grid-cols-1 gap-4 lg:grid-cols-7 lg:gap-3">
            {CHAPTER_JOURNEY.map((step, idx) => (
              <li
                key={step.step}
                className="relative grid grid-cols-[30px_1fr] items-start gap-3.5 lg:block"
              >
                <span
                  className={cn(
                    "relative z-10 grid h-[30px] w-[30px] place-items-center rounded-full border-2 bg-white text-[11px] font-bold",
                    idx === 0
                      ? "border-[#C98A2E] text-[#8C5C14]"
                      : "border-[#1A3C34] text-[#1A3C34]"
                  )}
                >
                  {step.step}
                </span>
                <div className="lg:mt-3">
                  <p className="text-[13px] font-semibold leading-snug text-[#1A3C34]">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[#525B56]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Concept A: Numbered 6-Row Corporate Collaboration Hover-Ledger */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
            <span
              className="inline-block h-[2px] w-5 bg-[#C98A2E]"
              aria-hidden="true"
            />
            All 6 Corporate Tracks
          </p>
          <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#1A3C34]">
            Structured field execution &amp; campus engagement.
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
            Coordinated student and early-career teams delivering disciplined
            audits, consent-based research, and campus brand programs.
          </p>
          <div className="mt-5">
            <Button href="/partners#corporate-enquiry" variant="secondary" size="md">
              Prepare Corporate Brief
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="border-t-2 border-[#1A3C34] lg:col-span-8">
          {PARTNER_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.id}
              className="grid grid-cols-[36px_1fr] items-baseline gap-4 border-b border-[#E2DDD3] py-4 transition-all duration-150 hover:pl-2 sm:grid-cols-[44px_1fr_auto]"
            >
              <span className="font-serif text-lg text-[#8C5C14]">
                0{idx + 1}
              </span>
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#1A3C34]">
                  {cap.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#525B56] sm:text-[13px]">
                  {cap.description}
                </p>
              </div>
              <span className="hidden w-fit rounded border border-[#E2DDD3] bg-[#F8F6F1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#1A3C34] sm:inline-flex">
                {cap.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
