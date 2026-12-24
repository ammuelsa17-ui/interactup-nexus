import {
  ClipboardCheck,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  Mic,
  Play,
  Timer,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type EditorialVisualVariant =
  | "mind-nutrients"
  | "live-projects"
  | "immersion"
  | "mock-press-jam"
  | "pillar-community"
  | "college-chapter"
  | "corporate-collab"
  | "consulting-pitch"
  | "video-coming-soon";

interface EditorialVisualProps {
  variant: EditorialVisualVariant;
  compact?: boolean;
  className?: string;
}

/**
 * Branded, non-photographic editorial visuals matching the approved Concept C
 * palette (#1A3C34, #122B25, #F8F6F1, #FFFFFF, #C98A2E, #8C5C14).
 *
 * Strictly grounded in verified programme categories and structure — zero
 * invented participants, zero generated people, zero implied photography.
 */
export function EditorialVisual({
  variant,
  compact = false,
  className,
}: EditorialVisualProps) {
  if (variant === "mind-nutrients") {
    return (
      <div
        className={cn(
          "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px] border border-[#E2DDD3] bg-[#F8F6F1] p-6 sm:p-7",
          className
        )}
        role="img"
        aria-label="Mind Nutrients editorial visual showing verified cohort themes: AI workflows, policy, valuation, and technology under timed teach-backs"
      >
        {/* Restrained concentric ring geometry */}
        <svg
          className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 opacity-[0.14]"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="100" cy="100" r="88" stroke="#1A3C34" strokeWidth="1" strokeDasharray="5 7" />
          <circle cx="100" cy="100" r="62" stroke="#C98A2E" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="36" stroke="#1A3C34" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C5C14]">
            <span className="inline-block h-[2px] w-4 bg-[#C98A2E]" aria-hidden="true" />
            Invite-Only Cohort
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[#E2DDD3] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#1A3C34]">
            <Timer className="h-3 w-3 text-[#8C5C14]" aria-hidden="true" />
            Timed Teach-Backs
          </span>
        </div>

        <div className="relative z-10 my-5">
          <p className="font-serif text-2xl font-semibold leading-tight text-[#1A3C34] sm:text-[28px]">
            Mind Nutrients
          </p>
          <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#525B56]">
            Small-group synthesis — study complex topics, structure sharp
            explanations, and teach back under strict timers.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-2 border-t border-[#E2DDD3] pt-4 sm:grid-cols-4">
          {["AI Workflows", "Policy", "Valuation", "Technology"].map(
            (topic, idx) => (
              <div
                key={topic}
                className="rounded border border-[#E2DDD3] bg-white px-2.5 py-2"
              >
                <span className="block font-serif text-[11px] font-semibold text-[#8C5C14]">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold text-[#1A3C34]">
                  {topic}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (variant === "live-projects") {
    const tracks = [
      { code: "01", title: "Mystery Audits", sub: "Service consistency checks" },
      { code: "02", title: "Fixed Asset Audits", sub: "Verification & tagging" },
      { code: "03", title: "Stock Audits", sub: "Inventory reconciliation" },
      { code: "04", title: "Youth Research", sub: "Consent-based insights" },
    ];
    return (
      <div
        className={cn(
          "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px] border border-[#E2DDD3] bg-white",
          compact ? "p-4" : "p-5 sm:p-7",
          className
        )}
        role="img"
        aria-label="Live Projects and Field Audits programme visual listing Mystery Audits, Fixed Asset Audits, Stock Audits, and Youth Research"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#E2DDD3] pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
            <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-[#8C5C14]" aria-hidden="true" />
            {compact ? "Field Audits" : "Applied Execution Matrix"}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#525B56]">
            4 Tracks
          </span>
        </div>

        <div className={cn("grid grid-cols-2", compact ? "my-3 gap-2" : "my-4 gap-2.5")}>
          {tracks.map((track) => (
            <div
              key={track.code}
              className={cn(
                "rounded border border-[#E2DDD3] border-t-2 border-t-[#1A3C34] bg-[#F8F6F1] first:border-t-[#C98A2E]",
                compact ? "px-2.5 py-2" : "px-3 py-2.5"
              )}
            >
              <span className="text-[9.5px] font-bold tracking-[0.1em] text-[#8C5C14]">
                {compact ? track.code : `TRACK ${track.code}`}
              </span>
              <p
                className={cn(
                  "mt-0.5 font-serif font-semibold leading-snug text-[#1A3C34]",
                  compact ? "text-xs" : "text-sm"
                )}
              >
                {track.title}
              </p>
              {!compact && (
                <p className="mt-0.5 text-[11px] text-[#525B56]">{track.sub}</p>
              )}
            </div>
          ))}
        </div>

        <p className="border-t border-[#E2DDD3] pt-2 text-[10px] font-medium text-[#525B56]">
          {compact
            ? "Student-led · Structured reporting"
            : "Coordinated student teams · Structured reporting templates"}
        </p>
      </div>
    );
  }

  if (variant === "immersion") {
    if (compact) {
      return (
        <div
          className={cn(
            "relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[4px] border border-[#122B25] bg-[#1A3C34] bg-editorial-dark px-3 py-2 text-center text-white",
            className
          )}
          role="img"
          aria-label="University Immersion Programme — New Delhi Edition branded graphic"
        >
          <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#D8B26E]">
            New Delhi Edition
          </span>
          <span className="mt-1 font-serif text-[13px] font-semibold leading-tight text-white">
            University Immersion
          </span>
          <span className="mt-1.5 text-[8.5px] tracking-[0.08em] text-[#D9E2DC]">
            2–7 Day Cycle
          </span>
        </div>
      );
    }

    return (
      <div
        className={cn(
          "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px] border border-[#122B25] bg-[#1A3C34] bg-editorial-dark p-6 text-white sm:p-7",
          className
        )}
        role="img"
        aria-label="University Immersion Programme — New Delhi Edition branded graphic highlighting the 4-stage experiential cycle"
      >
        <svg
          className="pointer-events-none absolute -bottom-16 -right-14 h-56 w-56 opacity-[0.12]"
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="110" cy="110" r="94" stroke="#D8B26E" strokeWidth="1.2" strokeDasharray="8 6" />
          <circle cx="110" cy="110" r="64" stroke="#FFFFFF" strokeWidth="1" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D8B26E]">
            <span className="inline-block h-[2px] w-4 bg-[#D8B26E]" aria-hidden="true" />
            New Delhi Edition
          </span>
          <span className="rounded border border-white/20 bg-[#122B25] px-2 py-0.5 text-[10px] font-semibold text-[#D9E2DC]">
            2–7 Day Cycle
          </span>
        </div>

        <div className="relative z-10 my-5">
          <p className="font-serif text-2xl font-semibold leading-tight text-white sm:text-[28px]">
            University Immersion Programme
          </p>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#D9E2DC]">
            Customizable experiential simulations, facilitated debriefs,
            behavioral observation, and qualitative faculty summaries.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-2 border-t border-white/15 pt-4 sm:grid-cols-4">
          {["Simulation", "Debrief", "Observation", "Insights"].map(
            (stage, idx) => (
              <div
                key={stage}
                className="rounded border border-white/15 bg-[#122B25] px-2.5 py-2"
              >
                <span className="block text-[9.5px] font-bold text-[#D8B26E]">
                  0{idx + 1}
                </span>
                <span className="mt-0.5 block text-[11px] font-semibold text-white">
                  {stage}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (variant === "mock-press-jam") {
    if (compact) {
      return (
        <div
          className={cn(
            "flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-[#E2DDD3] bg-[#F8F6F1] px-2.5 py-2 text-center",
            className
          )}
          role="img"
          aria-label="Mock Press and JAM format visual"
        >
          <Mic className="h-4 w-4 text-[#1A3C34]" aria-hidden="true" />
          <span className="mt-1.5 font-serif text-[11.5px] font-semibold leading-tight text-[#1A3C34]">
            Mock Press &amp; JAM
          </span>
          <span className="mt-0.5 text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#8C5C14]">
            60s · Q&amp;A
          </span>
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-[#E2DDD3] bg-[#F8F6F1] p-6 text-center",
          className
        )}
        role="img"
        aria-label="Mock Press and Just-A-Minute rapid speaking format visual"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C98A2E]/40 bg-[#F7EFE1] text-[#8C5C14]">
          <Mic className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="mt-3 font-serif text-xl font-semibold text-[#1A3C34]">
          Mock Press &amp; JAM
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#525B56]">
          Rapid media questioning &amp; concise 60-second spontaneous speaking
          drills.
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <span className="rounded border border-[#E2DDD3] bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1A3C34]">
            Just-A-Minute
          </span>
          <span className="rounded border border-[#E2DDD3] bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1A3C34]">
            Press Q&amp;A
          </span>
        </div>
      </div>
    );
  }

  if (variant === "pillar-community") {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between rounded-[4px] border border-[#E2DDD3] bg-white p-5",
          className
        )}
        role="img"
        aria-label="Community, Wellbeing and Global pillar visual covering Connect Circle, InteractUp Social, and InteractUp International"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
            Pillar D
          </span>
          <Globe2 className="h-4 w-4 text-[#1A3C34]" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          {["Connect Circle", "InteractUp Social", "InteractUp International"].map(
            (name) => (
              <div
                key={name}
                className="flex items-center gap-2.5 rounded border border-[#E2DDD3] bg-[#F8F6F1] px-3 py-2 text-xs font-semibold text-[#1A3C34]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#C98A2E]" aria-hidden="true" />
                {name}
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (variant === "college-chapter") {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between rounded-[4px] border border-[#E2DDD3] bg-white p-6",
          className
        )}
        role="img"
        aria-label="College Partnerships visual showing structured campus chapter infrastructure"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
            Institutional Model
          </span>
          <GraduationCap className="h-4 w-4 text-[#1A3C34]" aria-hidden="true" />
        </div>
        <div>
          <p className="font-serif text-xl font-semibold text-[#1A3C34]">
            Campus Chapter Framework
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
            A structured student-development calendar complementing existing
            clubs and placement cells.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["7-Step Onboarding", "Annual Calendar", "Immersion"].map((item) => (
            <span
              key={item}
              className="rounded border border-[#E2DDD3] bg-[#F8F6F1] px-2.5 py-1 text-[10px] font-semibold text-[#1A3C34]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "corporate-collab") {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col justify-between rounded-[4px] border border-[#E2DDD3] bg-white p-6",
          className
        )}
        role="img"
        aria-label="Corporate and Brand Partnerships visual listing audits, research, and campus activations"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
            Collaboration Tracks
          </span>
          <Layers className="h-4 w-4 text-[#1A3C34]" aria-hidden="true" />
        </div>
        <div>
          <p className="font-serif text-xl font-semibold text-[#1A3C34]">
            Field Execution &amp; Reach
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
            Coordinated student teams across structured audits, consent-based
            research, and campus brand formats.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Audits", "Youth Research", "Activations"].map((item) => (
            <span
              key={item}
              className="rounded border border-[#E2DDD3] bg-[#F8F6F1] px-2.5 py-1 text-[10px] font-semibold text-[#1A3C34]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "consulting-pitch") {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-[#E2DDD3] bg-[#F8F6F1] p-6 text-center",
          className
        )}
        role="img"
        aria-label="Consulting, Business Pitch and Extempore showcase format visual"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2DDD3] bg-white text-[#1A3C34]">
          <Compass className="h-5 w-5 text-[#8C5C14]" aria-hidden="true" />
        </span>
        <p className="mt-3 font-serif text-xl font-semibold text-[#1A3C34]">
          Case, Pitch &amp; Extempore
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#525B56]">
          Structured problem framing, timed business pitching, and live Q&amp;A
          defense.
        </p>
      </div>
    );
  }

  // video-coming-soon
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-[#122B25] bg-[#1A3C34] bg-editorial-dark p-6 text-center text-white",
        className
      )}
      role="img"
      aria-label="Session recap video coming soon"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B26E]/60 bg-[#122B25] text-[#D8B26E]">
        <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
      </span>
      <p className="mt-3 font-serif text-base font-semibold text-white">
        Session Recap Video
      </p>
      <p className="mt-1 max-w-xs text-xs text-[#D9E2DC]">
        Recorded highlights will appear here once published.
      </p>
    </div>
  );
}
