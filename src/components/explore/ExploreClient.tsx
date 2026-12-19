"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, ChevronDown, Search, X } from "lucide-react";
import { OPPORTUNITIES } from "@/data/opportunities";
import { AUDIENCE_LABELS, OPPORTUNITY_TYPES } from "@/lib/constants";
import { filterOpportunities } from "@/lib/filters";
import { OpportunityCard } from "@/components/explore/OpportunityCard";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "interactup-nexus-saved-opportunities-v1";

const STATUS_TABS = [
  { id: "all", label: "All listings" },
  { id: "active", label: "Active / Evergreen" },
  { id: "upcoming", label: "Upcoming cycles" },
  { id: "completed", label: "Past projects" },
] as const;

export function ExploreClient() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [audience, setAudience] = useState("all");
  const [status, setStatus] = useState("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed.filter((x): x is string => typeof x === "string"));
        }
      }
    } catch {
      // Ignore storage errors (private mode / disabled storage)
    }
  }, []);

  function toggleSave(id: string) {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }

  const filtered = useMemo(() => {
    const base = filterOpportunities(
      OPPORTUNITIES,
      query,
      type,
      audience,
      status
    );
    return savedOnly ? base.filter((o) => savedIds.includes(o.id)) : base;
  }, [query, type, audience, status, savedOnly, savedIds]);

  const hasFilters =
    query !== "" ||
    type !== "all" ||
    audience !== "all" ||
    status !== "all" ||
    savedOnly;

  function clearAll() {
    setQuery("");
    setType("all");
    setAudience("all");
    setStatus("all");
    setSavedOnly(false);
  }

  return (
    <div>
      {/* Quick status tabs + Saved toggle */}
      <div
        className="mb-5 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter by opportunity lifecycle"
      >
        {STATUS_TABS.map((tab) => {
          const count =
            tab.id === "all"
              ? OPPORTUNITIES.length
              : OPPORTUNITIES.filter((o) => o.status === tab.id).length;
          const active = status === tab.id && !savedOnly;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSavedOnly(false);
                setStatus(tab.id);
              }}
              className={cn(
                "min-h-[40px] rounded-full border px-4 text-xs font-semibold transition-colors",
                active
                  ? "border-[#101828] bg-[#101828] text-white"
                  : "border-[#E4E7EC] bg-white text-[#101828] hover:border-[#101828]"
              )}
            >
              {tab.label} ({count})
            </button>
          );
        })}

        <button
          type="button"
          aria-pressed={savedOnly}
          onClick={() => setSavedOnly((prev) => !prev)}
          className={cn(
            "inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors",
            savedOnly
              ? "border-[#101828] bg-[#C8F36B] text-[#101828]"
              : "border-[#E4E7EC] bg-white text-[#101828] hover:border-[#101828]"
          )}
        >
          <Bookmark
            className="h-3.5 w-3.5"
            fill={savedOnly ? "currentColor" : "none"}
          />
          Saved ({savedIds.length})
        </button>

        <Link
          href="/programs"
          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#7167E8] hover:underline"
        >
          Looking for the 13 core programs?
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Search & filter controls */}
      <div className="rounded-[20px] border border-[#E4E7EC] bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search opportunities, audits, workshops..."
              aria-label="Search opportunities"
              className="h-12 w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] pl-11 pr-10 text-sm text-[#101828] placeholder:text-[#667085] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#667085] hover:bg-[#E4E7EC]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="relative lg:col-span-3">
            <label htmlFor="explore-audience" className="sr-only">
              Filter by audience
            </label>
            <select
              id="explore-audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="nexus-select rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] text-sm font-medium text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            >
              <option value="all">All audiences</option>
              {Object.entries(AUDIENCE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
          </div>

          <div className="relative lg:col-span-2">
            <label htmlFor="explore-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="explore-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="nexus-select rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] text-sm font-medium text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            >
              <option value="all">All statuses</option>
              <option value="active">Active / Evergreen</option>
              <option value="upcoming">Upcoming cycles</option>
              <option value="completed">Past projects</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
          </div>

          <div className="flex items-center justify-between lg:col-span-2 lg:justify-end">
            <span className="text-sm text-[#667085]">
              <strong className="font-semibold text-[#101828]">
                {filtered.length}
              </strong>{" "}
              {filtered.length === 1 ? "result" : "results"}
            </span>
          </div>
        </div>

        {/* Category type pills */}
        <div
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E4E7EC] pt-4"
          role="group"
          aria-label="Filter by opportunity type"
        >
          <button
            type="button"
            onClick={() => setType("all")}
            className={cn(
              "min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors",
              type === "all"
                ? "bg-[#101828] text-white"
                : "bg-[#F6F7F2] text-[#101828] hover:bg-[#E4E7EC]"
            )}
          >
            All types
          </button>
          {OPPORTUNITY_TYPES.map((oppType) => (
            <button
              key={oppType}
              type="button"
              onClick={() => setType(oppType)}
              className={cn(
                "min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors",
                type === oppType
                  ? "bg-[#101828] text-white"
                  : "bg-[#F6F7F2] text-[#101828] hover:bg-[#E4E7EC]"
              )}
            >
              {oppType}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="ml-auto text-xs font-semibold text-[#7167E8] hover:underline"
            >
              Reset all
            </button>
          )}
        </div>
      </div>

      {/* Transparency note */}
      <p className="mt-4 text-xs text-[#667085]">
        Saved opportunities stay privately in your browser (localStorage) — no
        account or sign-in required. Only verified official sources and
        destinations are listed.
      </p>

      {/* Opportunity Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((opp) => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              saved={savedIds.includes(opp.id)}
              onToggleSave={toggleSave}
            />
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="mt-8 rounded-[20px] border border-dashed border-[#E4E7EC] bg-white px-6 py-16 text-center"
        >
          <p className="text-lg font-semibold text-[#101828]">
            {savedOnly && savedIds.length === 0
              ? "You haven't saved any opportunities yet"
              : "No opportunities match your current filters"}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#667085]">
            {savedOnly && savedIds.length === 0
              ? "Tap the bookmark icon on any opportunity card to keep it handy in this browser — no login needed."
              : "Some categories (such as standalone internships) are announced per cycle rather than kept open year-round. Reset filters or browse all 13 core programs."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex h-11 items-center rounded-[12px] bg-[#C8F36B] px-5 text-sm font-semibold text-[#101828] hover:bg-[#B7E554]"
            >
              {savedOnly && savedIds.length === 0
                ? "Browse all listings"
                : "Reset all filters"}
            </button>
            <Link
              href="/programs"
              className="inline-flex h-11 items-center rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] px-5 text-sm font-semibold text-[#101828] hover:border-[#101828]"
            >
              Browse 13 programs
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
