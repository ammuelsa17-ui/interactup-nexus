"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  Rocket,
  Users,
} from "lucide-react";
import { AUDIENCE_PATHWAYS } from "@/data/audiences";
import { INITIATIVES } from "@/data/initiatives";
import { Audience } from "@/types";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const ICONS: Record<Audience, React.ComponentType<{ className?: string }>> = {
  student: Users,
  professional: Briefcase,
  founder: Rocket,
  college: GraduationCap,
  company: Building2,
};

const NODE_POSITIONS: { id: Audience; x: number; y: number }[] = [
  { id: "student", x: 200, y: 54 },
  { id: "professional", x: 339, y: 155 },
  { id: "founder", x: 286, y: 318 },
  { id: "college", x: 114, y: 318 },
  { id: "company", x: 61, y: 155 },
];

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<Audience>("student");
  const active =
    AUDIENCE_PATHWAYS.find((p) => p.id === selectedId) ?? AUDIENCE_PATHWAYS[0];
  const ActiveIcon = ICONS[active.id];

  const linkedInitiatives = active.featuredSlugs
    .map((slug) => INITIATIVES.find((i) => i.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden border-y border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1C1E1C] sm:py-20"
    >
      <Container className="relative">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
            <span className="inline-block h-[2px] w-5 bg-[#C98A2E]" aria-hidden="true" />
            One Community. Multiple Possibilities.
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#1A3C34] sm:text-4xl lg:text-[42px]">
            The InteractUp Ecosystem — find where you belong.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525B56]">
            Five interconnected pathways converging into one collaborative youth
            ecosystem. Select a node to explore its focus and linked
            initiatives.
          </p>
        </div>

        {/* Interactive selector pills (accessible keyboard tablist) */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Select an InteractUp ecosystem pathway"
        >
          {AUDIENCE_PATHWAYS.map((pathway) => {
            const Icon = ICONS[pathway.id];
            const isSelected = pathway.id === selectedId;
            return (
              <button
                key={pathway.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(pathway.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                  isSelected
                    ? "border-[#1A3C34] bg-[#1A3C34] text-white"
                    : "border-[#C9C3B6] bg-white text-[#1A3C34] hover:border-[#C98A2E]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {pathway.title}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Lightweight interactive SVG/HTML constellation on crisp white frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[400px] rounded-xl border border-[#E2DDD3] bg-white p-2">
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full"
                aria-hidden="true"
              >
                {/* Concentric orbital rings */}
                <circle
                  cx="200"
                  cy="200"
                  r="146"
                  fill="none"
                  stroke="#E2DDD3"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="88"
                  fill="none"
                  stroke="rgba(201, 138, 46, 0.35)"
                />

                {/* Spokes connecting center to all 5 pathways */}
                {NODE_POSITIONS.map((node) => {
                  const isSelected = node.id === selectedId;
                  return (
                    <line
                      key={node.id}
                      x1="200"
                      y1="200"
                      x2={node.x}
                      y2={node.y}
                      stroke={isSelected ? "#C98A2E" : "#E2DDD3"}
                      strokeWidth={isSelected ? "2.5" : "1.4"}
                    />
                  );
                })}
              </svg>

              {/* Center core label */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-[#C98A2E] bg-[#F7EFE1] text-center">
                <span className="font-serif text-lg font-bold text-[#1A3C34]">13</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
                  Initiatives
                </span>
              </div>

              {/* Interactive outer pathway nodes */}
              {NODE_POSITIONS.map((node) => {
                const pathway = AUDIENCE_PATHWAYS.find((p) => p.id === node.id);
                if (!pathway) return null;
                const Icon = ICONS[node.id];
                const isSelected = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-label={`Inspect ${pathway.title} pathway`}
                    style={{
                      left: `${(node.x / 400) * 100}%`,
                      top: `${(node.y / 400) * 100}%`,
                    }}
                    className={cn(
                      "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-xl border px-3 py-2 text-[10px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5C14]",
                      isSelected
                        ? "border-[#1A3C34] bg-[#1A3C34] text-white shadow-md"
                        : "border-[#C9C3B6] bg-[#F8F6F1] text-[#1A3C34] hover:border-[#C98A2E]"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="max-w-[76px] truncate leading-none">
                      {pathway.id === "company" ? "Partners" : pathway.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Dynamic detail panel on crisp white editorial surface */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E2DDD3] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#C98A2E]/35 bg-[#F7EFE1] text-[#8C5C14]">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#1A3C34]">
                    {active.title}
                  </h3>
                  <p className="text-sm font-medium text-[#8C5C14]">
                    {active.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#525B56] sm:text-base">
                {active.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] px-3.5 py-3 text-xs font-medium text-[#1C1E1C]"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#E2DDD3] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666F69]">
                  Connected initiatives
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {linkedInitiatives.map((init) => (
                    <Link
                      key={init.id}
                      href={`/programs/${init.slug}`}
                      className="rounded-full border border-[#C9C3B6] bg-[#F8F6F1] px-3.5 py-1.5 text-xs font-medium text-[#1A3C34] transition-colors hover:border-[#C98A2E] hover:bg-[#F7EFE1] hover:text-[#8C5C14]"
                    >
                      {init.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={active.href} variant="primary" size="md">
                  {active.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="/#navigator" variant="secondary" size="md">
                  Match via Navigator
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
