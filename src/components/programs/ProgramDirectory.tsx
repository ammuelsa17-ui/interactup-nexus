"use client";

import { useMemo, useState } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { INITIATIVE_CATEGORIES, AUDIENCE_LABELS } from "@/lib/constants";
import { filterInitiatives } from "@/lib/filters";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { cn } from "@/lib/utils";

const AUDIENCE_FILTER_OPTIONS = [
  "all",
  "student",
  "professional",
  "founder",
  "college",
  "company",
] as const;

export function ProgramDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [audience, setAudience] = useState<string>("all");

  const filtered = useMemo(
    () => filterInitiatives(INITIATIVES, query, category, audience),
    [query, category, audience]
  );

  const hasActiveFilters = query !== "" || category !== "all" || audience !== "all";

  function clearAll() {
    setQuery("");
    setCategory("all");
    setAudience("all");
  }

  return (
    <div>
      {/* Controls bar */}
      <div className="rounded-[20px] border border-[#E4E7EC] bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
          {/* Search input */}
          <div className="relative lg:col-span-5">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search initiatives (e.g. speaking, startup, audits)..."
              aria-label="Search initiatives"
              className="h-12 w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] pl-11 pr-10 text-sm text-[#101828] placeholder:text-[#667085] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#667085] hover:bg-[#E4E7EC] hover:text-[#101828]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Audience dropdown */}
          <div className="relative lg:col-span-3">
            <label htmlFor="program-audience-filter" className="sr-only">
              Filter by audience
            </label>
            <select
              id="program-audience-filter"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="nexus-select rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] text-sm font-medium text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            >
              <option value="all">All audiences</option>
              {AUDIENCE_FILTER_OPTIONS.filter((a) => a !== "all").map((aud) => (
                <option key={aud} value={aud}>
                  {AUDIENCE_LABELS[aud]}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
          </div>

          {/* Count & Reset */}
          <div className="flex items-center justify-between lg:col-span-4 lg:justify-end lg:gap-4">
            <p className="text-sm text-[#667085]">
              Showing{" "}
              <strong className="font-semibold text-[#101828]">
                {filtered.length}
              </strong>{" "}
              of {INITIATIVES.length} initiatives
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-[#7167E8] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Category pills */}
        <div
          className="mt-4 flex flex-wrap gap-2 border-t border-[#E4E7EC] pt-4"
          role="group"
          aria-label="Filter by program category"
        >
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
              category === "all"
                ? "bg-[#101828] text-white"
                : "bg-[#F6F7F2] text-[#101828] hover:bg-[#E4E7EC]"
            )}
          >
            All Categories ({INITIATIVES.length})
          </button>
          {INITIATIVE_CATEGORIES.map((cat) => {
            const count = INITIATIVES.filter((i) => i.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "bg-[#101828] text-white"
                    : "bg-[#F6F7F2] text-[#101828] hover:bg-[#E4E7EC]"
                )}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((initiative) => (
            <ProgramCard key={initiative.id} initiative={initiative} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[20px] border border-dashed border-[#E4E7EC] bg-white px-6 py-16 text-center">
          <p className="text-lg font-semibold text-[#101828]">
            No matching initiatives found
          </p>
          <p className="mt-2 text-sm text-[#667085]">
            Try clearing your search or selecting a broader category or audience.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 inline-flex h-11 items-center rounded-[12px] bg-[#C8F36B] px-5 text-sm font-semibold text-[#101828] hover:bg-[#B7E554]"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
