import Link from "next/link";
import { ArrowUpRight, Calendar, Compass, Users } from "lucide-react";
import { Opportunity } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { AUDIENCE_LABELS } from "@/lib/constants";

interface OpportunityCardProps {
  opportunity: Opportunity;
}

const STATUS_CONFIG: Record<
  Opportunity["status"],
  { label: string; variant: "lime" | "upcoming" | "outline" }
> = {
  active: { label: "Active / Evergreen", variant: "lime" },
  upcoming: { label: "Upcoming cycle", variant: "upcoming" },
  completed: { label: "Completed / Past", variant: "outline" },
};

export function OpportunityCard({ opportunity }: OpportunityCardProps) {
  const status = STATUS_CONFIG[opportunity.status];

  return (
    <article className="card-interactive flex h-full flex-col rounded-[20px] border border-[#E4E7EC] bg-white p-6 hover:border-[#7167E8]/50">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="dark">{opportunity.type}</Badge>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug text-[#101828]">
        {opportunity.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#667085]">
        {opportunity.description}
      </p>

      <div className="mt-5 space-y-2 border-t border-[#E4E7EC] pt-4 text-xs text-[#667085]">
        <div className="flex items-start gap-2">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7167E8]" />
          <span>
            <strong className="font-medium text-[#101828]">Eligibility:</strong>{" "}
            {opportunity.eligibility}
          </span>
        </div>
        {opportunity.dateNote && (
          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7167E8]" />
            <span>{opportunity.dateNote}</span>
          </div>
        )}
        <div className="flex items-start gap-2">
          <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7167E8]" />
          <span>
            <strong className="font-medium text-[#101828]">Source:</strong>{" "}
            {opportunity.sourceUrl ? (
              <a
                href={opportunity.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E4E7EC] underline-offset-2 hover:text-[#101828]"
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
            className="rounded-md bg-[#F6F7F2] px-2.5 py-1 text-[11px] font-medium text-[#101828]"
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
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#C8F36B] px-4 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#B7E554]"
          >
            Open official link
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : opportunity.status === "completed" ? (
          <span className="text-xs font-medium text-[#667085]">
            Completed archive (closed)
          </span>
        ) : (
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[#E4E7EC] bg-[#F6F7F2] px-4 text-xs font-semibold text-[#101828] transition-colors hover:border-[#101828]"
          >
            Prepare enquiry
          </Link>
        )}

        {opportunity.initiativeSlug && (
          <Link
            href={`/programs/${opportunity.initiativeSlug}`}
            className="text-xs font-medium text-[#7167E8] hover:underline"
          >
            View program
          </Link>
        )}
      </div>
    </article>
  );
}
