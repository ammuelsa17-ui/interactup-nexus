"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Calendar,
  Check,
  Compass,
  Share2,
  Users,
} from "lucide-react";
import { Opportunity } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { AUDIENCE_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface OpportunityCardProps {
  opportunity: Opportunity;
  saved?: boolean;
  onToggleSave?: (id: string) => void;
}

const STATUS_CONFIG: Record<
  Opportunity["status"],
  { label: string; variant: "lime" | "upcoming" | "outline" }
> = {
  active: { label: "Active / Evergreen", variant: "lime" },
  upcoming: { label: "Upcoming cycle", variant: "upcoming" },
  completed: { label: "Completed / Past", variant: "outline" },
};

export function OpportunityCard({
  opportunity,
  saved = false,
  onToggleSave,
}: OpportunityCardProps) {
  const status = STATUS_CONFIG[opportunity.status];
  const [sharedState, setSharedState] = useState<"idle" | "copied">("idle");

  async function handleShare() {
    const shareUrl =
      opportunity.applicationUrl ||
      opportunity.sourceUrl ||
      (typeof window !== "undefined" ? window.location.href : "");
    const shareData = {
      title: opportunity.title,
      text: `${opportunity.title} — ${opportunity.description}`,
      url: shareUrl,
    };

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setSharedState("copied");
        setTimeout(() => setSharedState("idle"), 2000);
      }
    } catch {
      // User cancelled share dialog or clipboard unavailable
    }
  }

  return (
    <article className="card-interactive flex h-full flex-col rounded-[20px] border border-[#E2DDD3] bg-white p-6 hover:border-[#1A3C34]/50">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="dark">{opportunity.type}</Badge>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>

        {/* Bookmark & Share controls (no sign-in required) */}
        <div className="flex items-center gap-1.5">
          {onToggleSave && (
            <button
              type="button"
              onClick={() => onToggleSave(opportunity.id)}
              aria-pressed={saved}
              aria-label={
                saved
                  ? `Remove ${opportunity.title} from saved`
                  : `Save ${opportunity.title}`
              }
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                saved
                  ? "border-[#1A3C34] bg-[#1A3C34] text-white"
                  : "border-[#E2DDD3] bg-[#F8F6F1] text-[#525B56] hover:border-[#1A3C34] hover:text-[#1A3C34]"
              )}
            >
              <Bookmark
                className="h-4 w-4"
                fill={saved ? "currentColor" : "none"}
              />
            </button>
          )}
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${opportunity.title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2DDD3] bg-[#F8F6F1] text-[#525B56] transition-colors hover:border-[#1A3C34] hover:text-[#1A3C34]"
          >
            {sharedState === "copied" ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Share2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-[#1A3C34]">
        {opportunity.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B56]">
        {opportunity.description}
      </p>

      <div className="mt-5 space-y-2 border-t border-[#E2DDD3] pt-4 text-xs text-[#525B56]">
        <div className="flex items-start gap-2">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1A3C34]" />
          <span>
            <strong className="font-medium text-[#1A3C34]">Eligibility:</strong>{" "}
            {opportunity.eligibility}
          </span>
        </div>
        {opportunity.dateNote && (
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1A3C34]" />
            <span>{opportunity.dateNote}</span>
          </div>
        )}
        <div className="flex items-start gap-2">
          <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1A3C34]" />
          <span>
            <strong className="font-medium text-[#1A3C34]">Source:</strong>{" "}
            {opportunity.sourceUrl ? (
              <a
                href={opportunity.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E2DDD3] underline-offset-2 hover:text-[#1A3C34]"
              >
                {opportunity.sourceLabel}
              </a>
            ) : (
              opportunity.sourceLabel
            )}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {opportunity.audience.map((aud) => (
          <span
            key={aud}
            className="rounded-md bg-[#F8F6F1] px-2.5 py-1 text-[11px] font-medium text-[#1A3C34]"
          >
            {AUDIENCE_LABELS[aud] ?? aud}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 pt-2">
        {opportunity.applicationUrl ? (
          <a
            href={opportunity.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] bg-[#1A3C34] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#142F29]"
          >
            {opportunity.ctaLabel ?? "Open official link"}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : opportunity.status === "completed" ? (
          <span className="text-xs font-medium text-[#525B56]">
            Completed archive (closed)
          </span>
        ) : (
          <Link
            href="/contact"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-[#E2DDD3] bg-[#F8F6F1] px-4 text-xs font-semibold text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
          >
            Prepare enquiry
          </Link>
        )}

        {saved ? (
          <span className="text-[11px] font-semibold text-[#1A3C34]">
            Saved locally
          </span>
        ) : (
          opportunity.initiativeSlug && (
            <Link
              href={`/programs/${opportunity.initiativeSlug}`}
              className="text-xs font-medium text-[#1A3C34] hover:underline"
            >
              View program
            </Link>
          )
        )}
      </div>

      {sharedState === "copied" && (
        <p role="status" className="mt-2 text-[11px] font-medium text-emerald-700">
          Link copied to clipboard.
        </p>
      )}
    </article>
  );
}
