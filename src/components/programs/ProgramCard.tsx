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
    <article className="card-interactive flex h-full flex-col rounded-[20px] border border-[#E2DDD3] bg-white p-6 hover:border-[#C98A2E]">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Badge variant="violet" className="text-[11px]">
          {initiative.category}
        </Badge>
        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#525B56]">
          <Layers className="h-3.5 w-3.5" />
          {STYLE_LABELS[initiative.engagementStyle]}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-[#1A3C34]">
        {initiative.title}
      </h3>

      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B56]">
        {initiative.shortTagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {initiative.audience.map((aud) => (
          <span
            key={aud}
            className="rounded-md bg-[#F8F6F1] px-2.5 py-1 text-[11px] font-medium text-[#1A3C34]"
          >
            {AUDIENCE_LABELS[aud] ?? aud}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E2DDD3] pt-4">
        <Link
          href={`/programs/${initiative.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A3C34] transition-colors hover:text-[#8C5C14]"
        >
          Learn more
          <ArrowRight className="h-4 w-4" />
        </Link>
        <span className="truncate text-right text-xs text-[#525B56]">
          {initiative.format}
        </span>
      </div>
    </article>
  );
}
