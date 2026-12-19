import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { Initiative } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { AUDIENCE_LABELS } from "@/lib/constants";

interface ProgramCardProps {
  initiative: Initiative;
}

const STYLE_LABELS: Record<Initiative["engagementStyle"], string> = {
  "drop-in": "Flexible entry",
  structured: "Structured cohort",
  "hands-on": "Applied execution",
};

export function ProgramCard({ initiative }: ProgramCardProps) {
  return (
    <article className="card-interactive flex h-full flex-col rounded-[20px] border border-[#E4E7EC] bg-white p-6 hover:border-[#7167E8]/50">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Badge variant="violet" className="text-[11px]">
          {initiative.category}
        </Badge>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#667085]">
          <Layers className="h-3.5 w-3.5" />
          {STYLE_LABELS[initiative.engagementStyle]}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#101828]">
        {initiative.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#667085]">
        {initiative.shortTagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {initiative.audience.map((aud) => (
          <span
            key={aud}
            className="rounded-md bg-[#F6F7F2] px-2.5 py-1 text-[11px] font-medium text-[#101828]"
          >
            {AUDIENCE_LABELS[aud] ?? aud}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E4E7EC] pt-4">
        <Link
          href={`/programs/${initiative.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] transition-colors hover:text-[#7167E8]"
        >
          Learn more
          <ArrowRight className="h-4 w-4" />
        </Link>
        <span className="truncate text-right text-xs text-[#667085]">
          {initiative.format}
        </span>
      </div>
    </article>
  );
}
