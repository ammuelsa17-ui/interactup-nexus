import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ExploreClient } from "@/components/explore/ExploreClient";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Explore Opportunities",
  description:
    "Search and filter InteractUp opportunities across competitions, live projects, workshops, volunteering, and entrepreneurship.",
};

export default function ExplorePage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-14 text-white sm:py-16">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Opportunity Explorer
          </Badge>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Find opportunities that match your goals
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Filter across categories, target audiences, and status. Verified
                official links are clearly distinguished from upcoming cycles and
                historical archives.
              </p>
            </div>
            <a
              href={OFFICIAL_LINKS.speakerBooth}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[12px] bg-[#C8F36B] px-5 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#B7E554]"
            >
              Try 30-sec Speaker Booth
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <ExploreClient />
        </Container>
      </section>
    </>
  );
}
