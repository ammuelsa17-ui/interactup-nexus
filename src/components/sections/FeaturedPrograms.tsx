import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { INITIATIVES } from "@/data/initiatives";
import { INITIATIVE_CATEGORIES } from "@/lib/constants";

export function FeaturedPrograms() {
  const featured = INITIATIVES.filter((item) => item.highlight).slice(0, 6);

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="13 Specialized Initiatives"
            title="13 initiatives organized into four clear pillars"
            description="Every program currently published by InteractUp is preserved, categorized, and easy to compare."
          />
          <Button href="/programs" variant="dark" size="md" className="shrink-0">
            View all 13 programs
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Four category overview chips */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INITIATIVE_CATEGORIES.map((category, idx) => {
            const count = INITIATIVES.filter((i) => i.category === category).length;
            return (
              <div
                key={category}
                className="flex items-center justify-between rounded-[14px] border border-[#E2DDD3] bg-white px-4 py-3.5"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1A3C34]">
                    Pillar 0{idx + 1}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-[#1A3C34]">
                    {category}
                  </p>
                </div>
                <span className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F8F6F1] text-xs font-bold text-[#1A3C34]">
                  {count}
                </span>
              </div>
            );
          })}
        </div>

        {/* Featured 6 program cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((initiative) => (
            <ProgramCard key={initiative.id} initiative={initiative} />
          ))}
        </div>
      </Container>
    </section>
  );
}
