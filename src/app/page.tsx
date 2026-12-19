import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Hero } from "@/components/sections/Hero";
import { AudienceGrid } from "@/components/sections/AudienceGrid";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { FeaturedPrograms } from "@/components/sections/FeaturedPrograms";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PartnershipSection } from "@/components/sections/PartnershipSection";
import { FAQ } from "@/components/sections/FAQ";
import { NavigatorQuiz } from "@/components/navigator/NavigatorQuiz";
import { OFFICIAL_LINKS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceGrid />
      <ImpactStats />
      <FeaturedPrograms />

      {/* Interactive Nexus Navigator Section */}
      <section id="navigator" className="scroll-mt-20 py-8 sm:py-12">
        <Container>
          <NavigatorQuiz />
        </Container>
      </section>

      <HowItWorks />
      <PartnershipSection />
      <FAQ />

      {/* Final Editorial CTA Band */}
      <section className="bg-[#0B1220] py-16 text-white sm:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-[24px] border border-white/15 bg-[#101828] bg-grid-dark p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F36B]">
                Ready to participate?
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Find your circle or start a collaboration.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Browse active pathways, practice with the official 30-second
                Speaker Booth, or send a structured partnership enquiry.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button href="/explore" variant="primary" size="lg">
                Explore Opportunities
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={OFFICIAL_LINKS.speakerBooth}
                external
                variant="outlineLight"
                size="lg"
              >
                Open Speaker Booth
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
