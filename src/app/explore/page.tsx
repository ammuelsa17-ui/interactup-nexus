import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ExploreClient } from "@/components/explore/ExploreClient";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Explore Opportunities",
  description:
    "Search and filter InteractUp opportunities across competitions, live projects, workshops, volunteering, and entrepreneurship.",
  path: "/explore",
});

export default function ExplorePage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 text-[#1A3C34] sm:py-16">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Opportunity Explorer
          </Badge>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Find opportunities that match your goals
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[#525B56]">
                Filter across categories, target audiences, and status. Verified
                official links are clearly distinguished from upcoming cycles and
                historical archives.
              </p>
            </div>
            <a
              href={OFFICIAL_LINKS.speakerBooth}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[12px] bg-[#1A3C34] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#142F29]"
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
