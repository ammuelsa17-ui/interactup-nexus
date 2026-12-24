"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { REPORTED_FIGURES } from "@/lib/constants";
import { Audience } from "@/types";
import { cn } from "@/lib/utils";

interface WheelNode {
  id: Audience;
  label: string;
  x: number;
  y: number;
  summary: string;
  href: string;
  cta: string;
}

const WHEEL_NODES: WheelNode[] = [
  {
    id: "student",
    label: "Students",
    x: 180,
    y: 44,
    summary:
      "Speaking circles, debates, live projects, workshops, and peer mentorship inside the Core Student Community.",
    href: "/students",
    cta: "Open Student Pathway",
  },
  {
    id: "college",
    label: "Colleges",
    x: 282,
    y: 112,
    summary:
      "Structured campus chapters, annual speaking showcases, and the customizable University Immersion Programme.",
    href: "/colleges",
    cta: "Explore College Partnerships",
  },
  {
    id: "company",
    label: "Brands",
    x: 244,
    y: 222,
    summary:
      "Youth-led mystery audits, fixed asset and stock audits, consent-based research, and campus activations.",
    href: "/partners",
    cta: "Explore Brand Collaborations",
  },
  {
    id: "founder",
    label: "Founders",
    x: 116,
    y: 222,
    summary:
      "Start-Up Group pitch track (published form) and venture co-creation inside the invite-only Blueprint Syndicate.",
    href: "/founders",
    cta: "Open Founders Pathway",
  },
  {
    id: "professional",
    label: "Pros",
    x: 78,
    y: 112,
    summary:
      "Cross-industry networking, Mind Nutrients (invite-only) teach-backs, and authentic LinkedIn personal branding.",
    href: "/professionals",
    cta: "Open Professionals Pathway",
  },
];

const IMPACT_BARS = [
  {
    label: "Community Members",
    value: `${REPORTED_FIGURES.communityMembers.toLocaleString("en-IN")}+`,
    width: "92%",
    barClass: "bg-[#1A3C34]",
    note: "Organization-reported on interactup.in (4,500+ / 6,500+ also cited — canonical figure pending).",
  },
  {
    label: "Speaking & Debate Showcases",
    value: `${REPORTED_FIGURES.speakingShowcases}+`,
    width: "74%",
    barClass: "bg-[#C98A2E]",
    note: "Organization-reported cumulative speaking & debate forums.",
  },
  {
    label: "Campus Reach",
    value: `${REPORTED_FIGURES.campusReach}+`,
    width: "58%",
    barClass: "bg-[#1A3C34]",
    note: "Organization-reported reach; does not imply signed MOUs at every campus.",
  },
  {
    label: "Specialized Initiatives",
    value: `${REPORTED_FIGURES.specializedInitiatives}`,
    width: "100%",
    barClass: "bg-[#1A3C34]",
    note: "Verified & individually documented inside this platform.",
  },
];

export function EcosystemImpactViz() {
  const [activeId, setActiveId] = useState<Audience>("student");
  const activeNode =
    WHEEL_NODES.find((n) => n.id === activeId) ?? WHEEL_NODES[0];

  return (
    <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2">
      {/* Left: Interactive 5-Node SVG Ecosystem Wheel (center circle r=42 for crisp INITIATIVES fit) */}
      <div className="flex flex-col rounded-lg border border-[#E2DDD3] bg-white p-6 sm:p-8">
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
          <span
            className="inline-block h-[2px] w-5 bg-[#C98A2E]"
            aria-hidden="true"
          />
          05 — Ecosystem Architecture
        </p>
        <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#1A3C34] sm:text-[26px]">
          Five audiences, one connected hub.
        </h3>
        <p className="mt-1.5 text-xs text-[#666F69]">
          Select any node to inspect its role and open the dedicated pathway.
        </p>

        <div className="mt-5 flex flex-1 flex-col items-center justify-center">
          <svg
            viewBox="0 0 360 276"
            className="w-full max-w-[380px]"
            role="img"
            aria-label="Interactive five-audience InteractUp ecosystem wheel"
          >
            <circle
              cx="180"
              cy="140"
              r="102"
              fill="none"
              stroke="#E2DDD3"
              strokeDasharray="5 6"
              strokeWidth="1.5"
            />
            {WHEEL_NODES.map((node) => {
              const selected = node.id === activeId;
              return (
                <line
                  key={`line-${node.id}`}
                  x1="180"
                  y1="140"
                  x2={node.x}
                  y2={node.y}
                  stroke={selected ? "#C98A2E" : "#C9C3B6"}
                  strokeWidth={selected ? "2.4" : "1.4"}
                />
              );
            })}

            {/* Enlarged center hub circle (r=42) so "INITIATIVES" fits comfortably */}
            <circle cx="180" cy="140" r="42" fill="#1A3C34" />
            <text
              x="180"
              y="136"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="var(--font-source-serif), Georgia, serif"
              fontSize="20"
              fontWeight="700"
            >
              {REPORTED_FIGURES.specializedInitiatives}
            </text>
            <text
              x="180"
              y="153"
              textAnchor="middle"
              fill="#D8B26E"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="1.1"
            >
              INITIATIVES
            </text>

            {/* Interactive outer audience nodes */}
            {WHEEL_NODES.map((node) => {
              const selected = node.id === activeId;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label} pathway`}
                  aria-pressed={selected}
                  onClick={() => setActiveId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                  className="cursor-pointer transition-opacity hover:opacity-90 focus:outline-none"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="29"
                    fill={selected ? "#F7EFE1" : "#EAF0EC"}
                    stroke={selected ? "#C98A2E" : "#1A3C34"}
                    strokeWidth={selected ? "2.2" : "1.4"}
                  />
                  <text
                    x={node.x}
                    y={node.y + 3.5}
                    textAnchor="middle"
                    fill="#1A3C34"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-4 w-full border-l-[3px] border-[#C98A2E] bg-[#F8F6F1] px-4 py-3 text-xs leading-relaxed text-[#1C1E1C]">
            <p>
              <strong className="text-[#1A3C34]">{activeNode.label}:</strong>{" "}
              {activeNode.summary}
            </p>
            <Link
              href={activeNode.href}
              className="mt-2 inline-flex items-center gap-1 font-semibold text-[#1A3C34] underline decoration-[#C98A2E] underline-offset-4 hover:text-[#8C5C14]"
            >
              {activeNode.cta}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Right: Honest Proportional Footprint Bars */}
      <div className="flex flex-col justify-between rounded-lg border border-[#E2DDD3] bg-white p-6 sm:p-8">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
            <span
              className="inline-block h-[2px] w-5 bg-[#C98A2E]"
              aria-hidden="true"
            />
            Impact &amp; Transparency
          </p>
          <h3 className="mt-2.5 font-serif text-2xl font-semibold text-[#1A3C34] sm:text-[26px]">
            Published footprint, honestly attributed.
          </h3>

          <div className="mt-6 space-y-5">
            {IMPACT_BARS.map((bar) => (
              <div key={bar.label}>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1A3C34] sm:text-[13px]">
                    {bar.label}
                  </span>
                  <span className="font-serif text-lg font-bold text-[#8C5C14]">
                    {bar.value}
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full border border-[#E2DDD3] bg-[#F8F6F1]">
                  <div
                    className={cn("h-full rounded-full transition-all duration-700", bar.barClass)}
                    style={{ width: bar.width }}
                  />
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#666F69]">
                  {bar.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DDD3] pt-4 text-xs">
          <span className="text-[#666F69]">
            Reviewed {REPORTED_FIGURES.lastReviewed} · Zero audited guarantees
          </span>
          <Link
            href="/impact"
            className="font-semibold text-[#1A3C34] underline decoration-[#C98A2E] decoration-2 underline-offset-4 hover:text-[#8C5C14]"
          >
            Methodology &amp; Excluded Claims →
          </Link>
        </div>
      </div>
    </div>
  );
}
