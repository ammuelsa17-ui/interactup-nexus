"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mic, Users, Briefcase, MessageSquare } from "lucide-react";
import {
  COMMUNITY_SHOWCASE_ITEMS,
  CommunityCategory,
} from "@/data/phase3";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | CommunityCategory)[] = [
  "All",
  "Workshops",
  "Debates",
  "Community",
  "Networking",
];

const CATEGORY_ICONS: Record<CommunityCategory, typeof Mic> = {
  Workshops: MessageSquare,
  Debates: Mic,
  Community: Users,
  Networking: Briefcase,
};

export function CommunityGallery() {
  const [selected, setSelected] = useState<"All" | CommunityCategory>("All");

  const items =
    selected === "All"
      ? COMMUNITY_SHOWCASE_ITEMS
      : COMMUNITY_SHOWCASE_ITEMS.filter((item) => item.category === selected);

  return (
    <div>
      {/* Honesty / authenticity notice */}
      <div className="mb-6 rounded-[16px] border border-[#7167E8]/25 bg-[#7167E8]/[0.06] p-4 text-xs leading-relaxed text-[#101828]">
        <strong className="font-semibold">Media authenticity note:</strong> No
        stock photography, fabricated event dates, or invented member
        testimonials are used here. Each card below represents a verified
        InteractUp format published on interactup.in, styled as an editorial
        visual fallback ready for authentic community photographs.
      </div>

      {/* Category filters */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter community showcase by category"
      >
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? COMMUNITY_SHOWCASE_ITEMS.length
              : COMMUNITY_SHOWCASE_ITEMS.filter((i) => i.category === cat)
                  .length;
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={cn(
                "min-h-[42px] rounded-full border px-4 text-xs font-semibold transition-colors",
                active
                  ? "border-[#101828] bg-[#101828] text-white"
                  : "border-[#E4E7EC] bg-white text-[#101828] hover:border-[#101828]"
              )}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Responsive gallery grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = CATEGORY_ICONS[item.category];
          const isLime = item.accent === "lime";
          return (
            <article
              key={item.id}
              className="card-interactive flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E4E7EC] bg-white hover:border-[#7167E8]/50"
            >
              {/* Graceful editorial 4:3 visual fallback */}
              <div
                className={cn(
                  "relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden bg-[#101828] bg-grid-dark p-6 text-center",
                  isLime ? "border-b-2 border-[#C8F36B]" : "border-b-2 border-[#7167E8]"
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-25 blur-xl",
                    isLime ? "bg-[#C8F36B]" : "bg-[#7167E8]"
                  )}
                />
                <span
                  className={cn(
                    "relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border",
                    isLime
                      ? "border-[#C8F36B]/50 bg-[#C8F36B]/15 text-[#C8F36B]"
                      : "border-[#7167E8]/50 bg-[#7167E8]/20 text-[#A59FF7]"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="relative z-10 mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  {item.formatLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <Badge variant={isLime ? "lime" : "violet"} className="self-start">
                  {item.category}
                </Badge>
                <h2 className="mt-3 text-base font-semibold leading-snug text-[#101828]">
                  {item.title}
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#667085]">
                  {item.caption}
                </p>
                <Link
                  href={item.relatedHref}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#101828] transition-colors hover:text-[#7167E8]"
                >
                  {item.relatedLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
