import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INITIATIVES } from "@/data/initiatives";
import { INITIATIVE_CATEGORIES } from "@/lib/constants";

const ENTRY_LABELS: Record<string, string> = {
  "core-student-community": "Students · Colleges",
  "fluency-weekend-sessions": "Open Entry",
  inspiretalk: "Showcases",
  "theatre-group": "Workshops",
  "interactup-professionals": "Professionals",
  "mind-nutrients": "Invite-Only",
  "linkedin-personal-branding": "Career Track",
  "live-projects": "Applied Track",
  "blueprint-syndicate": "Invite-Only",
  "start-up-group": "Pitch Form",
  "connect-circle": "Community",
  "interactup-social": "Civic Impact",
  "interactup-international": "Global",
};

const PILLAR_CODES = ["A", "B", "C", "D"];

const HUB_ITEMS = [
  {
    title: "Ecosystem Explorer",
    description: "Interactive 5-audience pathway diagram preserved.",
    href: "/#ecosystem",
  },
  {
    title: "Nexus Navigator",
    description: "3-step rule-based matcher inside the homepage.",
    href: "/#navigator",
  },
  {
    title: "Experience Lab",
    description: "Speaker Booth links, Career Studio & Growth demo.",
    href: "/experience-lab",
  },
  {
    title: "Launchpad & Community",
    description: "Official forms & honest community showcase.",
    href: "/launchpad",
  },
];

export function MagazineInitiativesLedger() {
  return (
    <div>
      {/* Ruled 4-pillar horizontal editorial directory — zero visible route URLs */}
      <div className="border-t-2 border-[#1A3C34]">
        {INITIATIVE_CATEGORIES.map((category, idx) => {
          const items = INITIATIVES.filter((i) => i.category === category);
          return (
            <div
              key={category}
              className="grid grid-cols-1 gap-5 border-b border-[#C9C3B6] py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <h3 className="font-serif text-xl font-semibold leading-snug text-[#1A3C34]">
                  {category}
                </h3>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
                  Pillar {PILLAR_CODES[idx]} · {items.length} Initiatives
                </p>
              </div>

              <div className="divide-y divide-[#E2DDD3] border-t border-[#E2DDD3] lg:col-span-8 lg:border-t-0">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={`/programs/${item.slug}`}
                    className="group grid grid-cols-1 gap-2 py-3.5 transition-colors first:lg:pt-0 last:pb-0 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="font-serif text-[16px] font-semibold text-[#1A3C34] group-hover:text-[#8C5C14] sm:col-span-4">
                      {item.title}
                    </span>
                    <span className="text-[13px] leading-relaxed text-[#525B56] sm:col-span-5">
                      {item.shortTagline}
                    </span>
                    <span
                      className={
                        ENTRY_LABELS[item.slug] === "Invite-Only"
                          ? "inline-flex w-fit items-center gap-1 whitespace-nowrap rounded border border-[#C98A2E]/35 bg-[#F7EFE1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#8C5C14] sm:col-span-3 sm:justify-self-end"
                          : "inline-flex w-fit items-center gap-1 whitespace-nowrap rounded border border-[#E2DDD3] bg-[#F8F6F1] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1A3C34] sm:col-span-3 sm:justify-self-end"
                      }
                    >
                      {ENTRY_LABELS[item.slug] ?? "Initiative"}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Preserved interactive hubs strip — Ochre top rules, zero boxed clutter */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {HUB_ITEMS.map((hub) => (
          <Link
            key={hub.title}
            href={hub.href}
            className="group border-b border-t-2 border-b-[#E2DDD3] border-t-[#C98A2E] py-3.5 transition-colors hover:border-t-[#1A3C34]"
          >
            <div className="flex items-center justify-between gap-2">
              <strong className="text-sm font-semibold text-[#1A3C34] group-hover:text-[#8C5C14]">
                {hub.title}
              </strong>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#666F69] transition-transform group-hover:translate-x-0.5 group-hover:text-[#C98A2E]" />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#525B56]">
              {hub.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
