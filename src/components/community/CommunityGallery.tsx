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

const CARD_MOTIFS: Record<
  string,
  {
    code: string;
    theme: "forest" | "linen" | "sage" | "ochre";
    keyword: string;
  }
> = {
  "showcase-fluency": { code: "01", theme: "linen", keyword: "Spoken Fluency" },
  "showcase-linkedin": { code: "02", theme: "sage", keyword: "Digital Presence" },
  "showcase-inspiretalk": { code: "03", theme: "forest", keyword: "Stage & Debate" },
  "showcase-extempore": { code: "04", theme: "linen", keyword: "Global Dialogue" },
  "showcase-connect-circle": { code: "05", theme: "ochre", keyword: "Peer Wellbeing" },
  "showcase-social": { code: "06", theme: "sage", keyword: "Civic Outreach" },
  "showcase-professionals": { code: "07", theme: "forest", keyword: "Cross-Industry" },
  "showcase-startup": { code: "08", theme: "ochre", keyword: "Founder Huddles" },
};

export function CommunityGallery() {
  const [selected, setSelected] = useState<"All" | CommunityCategory>("All");

  const items =
    selected === "All"
      ? COMMUNITY_SHOWCASE_ITEMS
      : COMMUNITY_SHOWCASE_ITEMS.filter((item) => item.category === selected);

  return (
    <div>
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
                  ? "border-[#1A3C34] bg-[#1A3C34] text-white"
                  : "border-[#E2DDD3] bg-white text-[#1A3C34] hover:border-[#1A3C34]"
              )}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Consistent editorial showcase grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = CATEGORY_ICONS[item.category];
          const motif = CARD_MOTIFS[item.id] ?? {
            code: "•",
            theme: "linen",
            keyword: item.category,
          };
          const isForest = motif.theme === "forest";
          const isSage = motif.theme === "sage";
          const isOchre = motif.theme === "ochre";
          return (
            <article
              key={item.id}
              className="card-interactive flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E2DDD3] bg-white hover:border-[#1A3C34]/50"
            >
              {/* Intentional editorial graphic header matching Concept C palette */}
              <div
                className={cn(
                  "relative flex aspect-[4/3] flex-col justify-between overflow-hidden border-b p-5",
                  isForest
                    ? "border-[#122B25] bg-[#1A3C34] bg-editorial-dark text-white"
                    : isSage
                      ? "border-[#DCE5DF] bg-[#EAF0EC] text-[#1A3C34]"
                      : isOchre
                        ? "border-[#E9DAC0] bg-[#F7EFE1] text-[#1A3C34]"
                        : "border-[#E2DDD3] bg-[#F8F6F1] text-[#1A3C34]"
                )}
              >
                {/* Restrained decorative arc */}
                <svg
                  className={cn(
                    "pointer-events-none absolute -bottom-10 -right-10 h-36 w-36",
                    isForest ? "opacity-[0.14]" : "opacity-[0.12]"
                  )}
                  viewBox="0 0 160 160"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="80"
                    cy="80"
                    r="64"
                    stroke={isForest ? "#D8B26E" : "#1A3C34"}
                    strokeWidth="1.2"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="42"
                    stroke={isForest ? "#FFFFFF" : "#C98A2E"}
                    strokeWidth="1"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-serif text-xl leading-none",
                      isForest ? "text-[#D8B26E]" : "text-[#8C5C14]"
                    )}
                  >
                    {motif.code}
                  </span>
                  <span
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border",
                      isForest
                        ? "border-white/20 bg-[#122B25] text-[#D8B26E]"
                        : "border-[#E2DDD3] bg-white text-[#1A3C34]"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative z-10">
                  <span
                    className={cn(
                      "block h-[2px] w-6",
                      isForest ? "bg-[#D8B26E]" : "bg-[#C98A2E]"
                    )}
                    aria-hidden="true"
                  />
                  <p
                    className={cn(
                      "mt-2 font-serif text-lg font-semibold leading-snug",
                      isForest ? "text-white" : "text-[#1A3C34]"
                    )}
                  >
                    {motif.keyword}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <Badge
                  variant={item.accent === "lime" ? "teal" : "light"}
                  className="self-start"
                >
                  {item.category}
                </Badge>
                <h2 className="mt-3 font-serif text-base font-semibold leading-snug text-[#1A3C34]">
                  {item.title}
                </h2>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#525B56]">
                  {item.caption}
                </p>
                <Link
                  href={item.relatedHref}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3C34] transition-colors hover:text-[#8C5C14]"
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
