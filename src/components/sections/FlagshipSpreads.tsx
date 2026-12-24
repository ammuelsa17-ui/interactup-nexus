import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import {
  EditorialVisual,
  EditorialVisualVariant,
} from "@/components/ui/EditorialVisual";
import { Reveal } from "@/components/ui/Reveal";
import { OFFICIAL_MEDIA_PATHS, resolveOfficialImageEntry } from "@/lib/media";
import { cn } from "@/lib/utils";

interface SpreadItem {
  index: string;
  pillar: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  src: string;
  mediaLabel: string;
  mediaHint: string;
  fallbackVariant?: EditorialVisualVariant;
  figureCaption: string;
  tags: { label: string; ochre?: boolean }[];
  reversed?: boolean;
}

const FLAGSHIP_SPREADS: SpreadItem[] = [
  {
    index: "01",
    pillar: "Soft Skills & Leadership",
    title: "InspireTalk & Intense Speaking Battles",
    description:
      "Prepared talks, rebuttals, mock presses, and impromptu speaking stages designed to help students conquer stage anxiety and articulate ideas under real time pressure.",
    href: "/programs/inspiretalk",
    ctaLabel: "Read InspireTalk Overview",
    src: OFFICIAL_MEDIA_PATHS.initiatives.inspiretalkSpeaking,
    mediaLabel: "InspireTalk Stage / Debate Moment",
    mediaHint: "Prepared talks, debates, and public-speaking showcases.",
    figureCaption: "Figure 01 · Speaking & debate format",
    tags: [
      { label: "Showcases" },
      { label: "Debates" },
      { label: "Public Speaking" },
    ],
  },
  {
    index: "02",
    pillar: "Careers & Professional Development",
    title: "Mind Nutrients Cohort",
    description:
      "A focused small-group cohort where builders unpack complex topics — AI workflows, policy, valuation, and technology — and teach them back under strict timers.",
    href: "/programs/mind-nutrients",
    ctaLabel: "Explore Mind Nutrients",
    src: OFFICIAL_MEDIA_PATHS.initiatives.mindNutrients,
    mediaLabel: "Small-Group Discussion & Synthesis",
    mediaHint: "Structured synthesis across AI workflows, policy, valuation, and technology.",
    fallbackVariant: "mind-nutrients",
    figureCaption: "Figure 02 · Curated learning cohort",
    tags: [
      { label: "Invite-Only · Apply for Invitation", ochre: true },
      { label: "Timed Teach-Backs" },
    ],
    reversed: true,
  },
  {
    index: "03",
    pillar: "Entrepreneurship & Execution",
    title: "Live Projects & Field Audits",
    description:
      "Structured, youth-led execution spanning mystery audits, fixed asset audits, stock audits, and consent-based youth research — connecting student rigor with brand needs.",
    href: "/programs/live-projects",
    ctaLabel: "Inspect Live Projects",
    src: OFFICIAL_MEDIA_PATHS.initiatives.liveProjectsAudits,
    mediaLabel: "Field Audit / Research Team Briefing",
    mediaHint: "Mystery audits, fixed asset audits, stock audits, and youth research.",
    fallbackVariant: "live-projects",
    figureCaption: "Figure 03 · Applied execution track",
    tags: [
      { label: "Mystery Audits" },
      { label: "Asset & Stock" },
      { label: "Youth Research" },
    ],
  },
  {
    index: "04",
    pillar: "Entrepreneurship & Ventures",
    title: "Start-Up Group & Blueprint Syndicate",
    description:
      "Early-stage founders refine pitches through the published Start-Up Launchpad form, while selected members co-create ventures inside the curated Blueprint Syndicate.",
    href: "/programs/start-up-group",
    ctaLabel: "View Start-Up Group",
    src: OFFICIAL_MEDIA_PATHS.initiatives.startupBlueprint,
    mediaLabel: "Founder Pitch & Feedback Round",
    mediaHint: "Founder pitch refinement and venture co-creation.",
    figureCaption: "Figure 04 · Venture co-creation",
    tags: [
      { label: "Published Pitch Form" },
      { label: "Syndicate: Invite-Only", ochre: true },
    ],
    reversed: true,
  },
];

export function FlagshipSpreads() {
  return (
    <div className="divide-y divide-[#E2DDD3] border-t border-[#E2DDD3]">
      {FLAGSHIP_SPREADS.map((spread) => {
        const orientation = resolveOfficialImageEntry(spread.src)?.meta?.orientation;
        const isPortrait = orientation === "portrait";
        const isSquare = orientation === "square";
        return (
        <Reveal key={spread.index}>
          <article className="grid grid-cols-1 items-center gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div
              className={cn(
                isPortrait ? "lg:col-span-7" : "lg:col-span-6",
                spread.reversed &&
                  (isPortrait
                    ? "lg:order-2 lg:col-span-7 lg:col-start-6"
                    : "lg:order-2 lg:col-span-5 lg:col-start-8")
              )}
            >
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl font-normal text-[#1A3C34]">
                  {spread.index}
                </span>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
                  {spread.pillar}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold leading-[1.14] tracking-tight text-[#1A3C34] sm:text-3xl lg:text-[34px]">
                {spread.title}
              </h3>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#525B56]">
                {spread.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {spread.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={cn(
                      "inline-flex items-center rounded border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em]",
                      tag.ochre
                        ? "border-[#C98A2E]/40 bg-[#F7EFE1] text-[#8C5C14]"
                        : "border-[#E2DDD3] bg-white text-[#1A3C34]"
                    )}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              <Link
                href={spread.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A3C34] underline decoration-[#C98A2E] decoration-2 underline-offset-4 transition-colors hover:text-[#8C5C14]"
              >
                {spread.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Orientation-Aware Editorial Media Column */}
            <div
              className={cn(
                "relative",
                isPortrait ? "lg:col-span-5" : "lg:col-span-6",
                spread.reversed &&
                  (isPortrait ? "lg:order-1 lg:col-span-5" : "lg:order-1 lg:col-span-6")
              )}
            >
              <div
                className={cn(
                  "mx-auto w-full pb-4",
                  isPortrait
                    ? "max-w-[330px]"
                    : isSquare
                      ? "max-w-[390px]"
                      : "max-w-none"
                )}
              >
                <OfficialMediaSlot
                  kind="photo"
                  aspect="16/9"
                  fit="auto"
                  src={spread.src}
                  alt={spread.title}
                  label={spread.mediaLabel}
                  caption={spread.mediaHint}
                  fallbackVisual={
                    spread.fallbackVariant ? (
                      <EditorialVisual variant={spread.fallbackVariant} />
                    ) : undefined
                  }
                  className={cn(
                    "rounded-[4px] bg-white",
                    (isPortrait || isSquare) &&
                      "shadow-[0_14px_32px_-20px_rgba(26,60,52,0.28)]"
                  )}
                />
                <span className="mt-2 inline-block border border-[#E2DDD3] bg-white px-3 py-1 text-[10.5px] font-medium text-[#525B56] shadow-sm">
                  {spread.figureCaption}
                </span>
              </div>
            </div>
          </article>
        </Reveal>
        );
      })}
    </div>
  );
}
