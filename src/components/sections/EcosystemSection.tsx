"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  Handshake,
  Rocket,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AUDIENCE_PATHWAYS } from "@/data/audiences";
import { getInitiativeBySlug } from "@/data/initiatives";
import { Audience } from "@/types";
import { cn } from "@/lib/utils";

const ICONS: Record<Audience, typeof GraduationCap> = {
  student: GraduationCap,
  professional: Briefcase,
  founder: Rocket,
  college: Building2,
  company: Handshake,
};

/**
 * Coordinates for the lightweight SVG/CSS ecosystem hub-and-spoke diagram.
 * Center hub sits at (200, 200) inside a 400x400 viewBox.
 */
const NODE_POSITIONS: { id: Audience; x: number; y: number }[] = [
  { id: "student", x: 200, y: 54 },
  { id: "professional", x: 338, y: 152 },
  { id: "founder", x: 286, y: 318 },
  { id: "college", x: 114, y: 318 },
  { id: "company", x: 62, y: 152 },
];

export function EcosystemSection() {
  const [selectedId, setSelectedId] = useState<Audience>("student");
  const active =
    AUDIENCE_PATHWAYS.find((p) => p.id === selectedId) ?? AUDIENCE_PATHWAYS[0];
  const ActiveIcon = ICONS[active.id];

  const linkedInitiatives = active.featuredSlugs
    .map((slug) => getInitiativeBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden bg-[#0B1220] bg-grid-dark py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="glow-violet pointer-events-none absolute left-0 top-1/3 h-[380px] w-[380px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="glow-lime pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full"
      />

      <Container className="relative">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F36B]">
            One Community. Multiple Possibilities.
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px]">
            The InteractUp Ecosystem — find where you belong.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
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
                    ? "border-[#C8F36B] bg-[#C8F36B] text-[#101828]"
                    : "border-white/15 bg-white/5 text-slate-200 hover:border-white/40 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {pathway.title}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Lightweight interactive SVG/HTML constellation */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[400px] rounded-[24px] border border-white/10 bg-[#101828]/80 p-2">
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
                  stroke="rgba(255,255,255,0.09)"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="88"
                  fill="none"
                  stroke="rgba(113,103,232,0.28)"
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
                      stroke={isSelected ? "#C8F36B" : "rgba(255,255,255,0.14)"}
                      strokeWidth={isSelected ? "2.5" : "1.2"}
                    />
                  );
                })}
              </svg>

              {/* Center core label */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#C8F36B]/50 bg-[#0B1220] text-center">
                <span className="text-lg font-bold text-[#C8F36B]">13+</span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  Initiatives
                </span>
              </div>

              {/* Interactive outer pathway nodes */}
              {NODE_POSITIONS.map((node) => {
                const pathway = AUDIENCE_PATHWAYS.find((p) => p.id === node.id)!;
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
                      "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-2xl border px-3 py-2 text-[10px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8F36B]",
                      isSelected
                        ? "border-[#C8F36B] bg-[#C8F36B] text-[#101828] shadow-lg"
                        : "border-white/20 bg-[#0B1220] text-white hover:border-[#C8F36B]/60"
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

          {/* Right: Dynamic detail panel for active pathway */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] border border-white/15 bg-[#101828] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8F36B]/15 text-[#C8F36B]">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-white">
                    {active.title}
                  </h3>
                  <p className="text-sm font-medium text-[#C8F36B]">
                    {active.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {active.description}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {active.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-white/10 bg-[#0B1220] px-3.5 py-3 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Connected initiatives
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {linkedInitiatives.map((init) => (
                    <Link
                      key={init.id}
                      href={`/programs/${init.slug}`}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#C8F36B] hover:text-[#C8F36B]"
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
                <Button href="/#navigator" variant="outlineLight" size="md">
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
