"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { INITIATIVE_CATEGORIES } from "@/lib/constants";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import {
  EditorialVisual,
  EditorialVisualVariant,
} from "@/components/ui/EditorialVisual";
import { OFFICIAL_MEDIA_PATHS, resolveOfficialImageEntry } from "@/lib/media";
import { cn } from "@/lib/utils";

const PILLAR_META: Record<
  (typeof INITIATIVE_CATEGORIES)[number],
  {
    code: string;
    shortTitle: string;
    previewLabel: string;
    summary: string;
    mediaTitle: string;
    mediaCaption: string;
    src: string;
    fallbackSrc?: string;
    fallbackVariant?: EditorialVisualVariant;
  }
> = {
  "Soft Skills & Leadership": {
    code: "A",
    shortTitle: "Soft Skills & Leadership",
    previewLabel: "InspireTalk, Fluency, Theatre, Core Student",
    summary:
      "Speaking stages, impromptu battles, weekend fluency cohorts, and theatre improvisation helping students communicate with calm authority.",
    mediaTitle: "Debates, InspireTalk & Stage Workshops",
    mediaCaption: "Speaking forums, fluency cohorts, and theatre workshops.",
    src: OFFICIAL_MEDIA_PATHS.initiatives.pillarSoftSkills,
    fallbackSrc: OFFICIAL_MEDIA_PATHS.initiatives.inspiretalkSpeaking,
  },
  "Careers & Professional Development": {
    code: "B",
    shortTitle: "Careers & Professional",
    previewLabel: "Professionals, Mind Nutrients, LinkedIn",
    summary:
      "Cross-industry networking, personal branding sprints, and Mind Nutrients (invite-only) timed teach-backs for career clarity.",
    mediaTitle: "CV Reviews & Career Sessions",
    mediaCaption: "Networking meetups, CV reviews, and career clarity sessions.",
    src: OFFICIAL_MEDIA_PATHS.initiatives.pillarCareers,
    fallbackSrc: OFFICIAL_MEDIA_PATHS.initiatives.mindNutrients,
  },
  "Entrepreneurship & Execution": {
    code: "C",
    shortTitle: "Entrepreneurship & Execution",
    previewLabel: "Live Projects, Blueprint, Start-Up Group",
    summary:
      "Hands-on brand audits, consent-based youth research, founder pitch rounds, and the curated Blueprint Syndicate.",
    mediaTitle: "Field Audits & Startup Pitches",
    mediaCaption: "Mystery, asset, and stock audits alongside founder tracks.",
    src: OFFICIAL_MEDIA_PATHS.initiatives.pillarEntrepreneurship,
    fallbackSrc: OFFICIAL_MEDIA_PATHS.initiatives.liveProjectsAudits,
    fallbackVariant: "live-projects",
  },
  "Community, Wellbeing & Global": {
    code: "D",
    shortTitle: "Community & Global",
    previewLabel: "Connect Circle, Social, International",
    summary:
      "Supportive peer circles, civic outreach drives, and cross-border speaking dialogues connecting diverse regions.",
    mediaTitle: "Circles, Civic Drives & Global Forums",
    mediaCaption: "Peer circles, civic outreach, and cross-border dialogues.",
    src: OFFICIAL_MEDIA_PATHS.initiatives.pillarCommunityGlobal,
    fallbackVariant: "pillar-community",
  },
};

const ENTRY_LABELS: Record<string, string> = {
  "mind-nutrients": "Invite-Only",
  "blueprint-syndicate": "Invite-Only",
  "start-up-group": "Pitch Form",
};

const HUB_ITEMS = [
  {
    title: "Ecosystem Explorer",
    description: "Interactive 5-audience wheel and footprint below.",
    href: "/#ecosystem",
  },
  {
    title: "Nexus Navigator",
    description: "3-step rule-based matcher inside the homepage.",
    href: "/#navigator",
  },
  {
    title: "Experience Lab",
    description: "Speaker Booth links, Career Studio & Growth demo.",
    href: "/experience-lab",
  },
  {
    title: "Launchpad & Community",
    description: "Official forms & honest community showcase.",
    href: "/launchpad",
  },
];

export function PillarSpotlight() {
  const [activeCategory, setActiveCategory] = useState<
    (typeof INITIATIVE_CATEGORIES)[number]
  >(INITIATIVE_CATEGORIES[0]);

  const activeMeta = PILLAR_META[activeCategory];
  const activeInitiatives = INITIATIVES.filter(
    (item) => item.category === activeCategory
  );
  const activeMediaOrientation = resolveOfficialImageEntry(
    activeMeta.src,
    activeMeta.fallbackSrc
  )?.meta?.orientation;

  return (
    <div>
      {/* Concept B: Left-Rail Interactive Pillar Switcher */}
      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
        <div
          className="flex flex-col border-t-2 border-[#1A3C34] lg:col-span-5"
          role="tablist"
          aria-label="Explore InteractUp strategic pillars"
        >
          {INITIATIVE_CATEGORIES.map((category) => {
            const meta = PILLAR_META[category];
            const count = INITIATIVES.filter(
              (i) => i.category === category
            ).length;
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "border-b border-[#E2DDD3] px-4 py-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C14]",
                  isSelected
                    ? "border-l-[3px] border-l-[#C98A2E] bg-[#F8F6F1] pl-5"
                    : "border-l-[3px] border-l-transparent bg-transparent hover:bg-[#F8F6F1]/70 hover:pl-5"
                )}
              >
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
                  Pillar {meta.code} · {count} Initiatives
                </span>
                <span className="mt-1 block font-serif text-lg font-semibold text-[#1A3C34]">
                  {meta.shortTitle}
                </span>
                <span className="mt-0.5 block text-xs text-[#666F69]">
                  {meta.previewLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Spotlight Stage — consistent height across Pillars A–D */}
        <div
          role="tabpanel"
          className="grid min-h-[396px] grid-cols-1 items-center gap-6 rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-5 sm:p-6 md:grid-cols-12 lg:col-span-7"
        >
          <div
            className={cn(
              "mx-auto flex w-full items-center justify-center md:col-span-5",
              activeMediaOrientation === "portrait" && "max-w-[260px]",
              activeMediaOrientation === "square" && "max-w-[280px]"
            )}
          >
            <OfficialMediaSlot
              kind="photo"
              aspect="4/3"
              fit="auto"
              src={activeMeta.src}
              fallbackSrc={activeMeta.fallbackSrc}
              fallbackVisual={
                activeMeta.fallbackVariant ? (
                  <EditorialVisual
                    variant={activeMeta.fallbackVariant}
                    compact={activeMeta.fallbackVariant === "live-projects"}
                  />
                ) : undefined
              }
              alt={activeCategory}
              label={activeMeta.mediaTitle}
              caption={activeMeta.mediaCaption}
              className={cn(
                "bg-white",
                (activeMediaOrientation === "portrait" ||
                  activeMediaOrientation === "square") &&
                  "shadow-sm"
              )}
            />
          </div>
          <div className="md:col-span-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
              Pillar {activeMeta.code} Spotlight
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#1A3C34]">
              {activeCategory}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
              {activeMeta.summary}
            </p>

            <ul className="mt-4 divide-y divide-dotted divide-[#C9C3B6]">
              {activeInitiatives.map((item) => {
                const badgeLabel = ENTRY_LABELS[item.slug];
                return (
                  <li key={item.id}>
                    <Link
                      href={`/programs/${item.slug}`}
                      className="group flex items-center justify-between gap-3 py-2.5 text-sm font-medium text-[#1A3C34] transition-colors hover:text-[#8C5C14]"
                    >
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <span
                          className="font-bold text-[#8C5C14]"
                          aria-hidden="true"
                        >
                          →
                        </span>
                        <span className="truncate">{item.title}</span>
                      </span>
                      {badgeLabel && (
                        <span
                          className={cn(
                            "shrink-0 rounded border px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em]",
                            badgeLabel === "Invite-Only"
                              ? "border-[#C98A2E]/40 bg-[#F7EFE1] text-[#8C5C14]"
                              : "border-[#E2DDD3] bg-white text-[#1A3C34]"
                          )}
                        >
                          {badgeLabel}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Concept A: Complete 13-Initiative Directory (Zero visible route URLs) */}
      <details
        open
        className="group mt-8 rounded-md border border-[#C9C3B6] bg-[#F8F6F1] p-5 sm:p-6"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-semibold text-[#1A3C34] sm:text-xl [&::-webkit-details-marker]:hidden">
          <span>Complete Index — All 13 Official Initiatives</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-sans text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8C5C14]">
            4 Pillars
            <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" />
          </span>
        </summary>
        <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[#E2DDD3] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          {INITIATIVE_CATEGORIES.map((category) => {
            const meta = PILLAR_META[category];
            const items = INITIATIVES.filter((i) => i.category === category);
            return (
              <div key={category}>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
                  {meta.shortTitle}
                </h4>
                <ul className="mt-2.5 divide-y divide-dotted divide-[#C9C3B6]">
                  {items.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/programs/${item.slug}`}
                        className="flex items-center justify-between gap-2 py-2 text-[13px] font-medium text-[#1C1E1C] transition-colors hover:text-[#1A3C34] hover:underline"
                      >
                        <span>{item.title}</span>
                        {ENTRY_LABELS[item.slug] === "Invite-Only" && (
                          <span className="shrink-0 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#8C5C14]">
                            Invite
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </details>

      {/* Preserved interactive hubs strip */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HUB_ITEMS.map((hub) => (
          <Link
            key={hub.title}
            href={hub.href}
            className="group border-b border-t-2 border-b-[#E2DDD3] border-t-[#C98A2E] py-3.5 transition-colors hover:border-t-[#1A3C34]"
          >
            <div className="flex items-center justify-between gap-2">
              <strong className="text-sm font-semibold text-[#1A3C34] group-hover:text-[#8C5C14]">
                {hub.title}
              </strong>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#666F69] transition-transform group-hover:translate-x-0.5 group-hover:text-[#C98A2E]" />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
              {hub.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
