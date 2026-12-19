import { ArrowRight, ArrowUpRight, Sparkles, Rocket, Users } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Hero } from "@/components/sections/Hero";
import { EcosystemSection } from "@/components/sections/EcosystemSection";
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
      <ImpactStats />
      <EcosystemSection />

      {/* Phase 3 Experiences Strip */}
      <section className="border-b border-[#E4E7EC] bg-white py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <Link
              href="/experience-lab"
              className="card-interactive group flex h-full flex-col rounded-[20px] border border-[#E4E7EC] bg-[#F6F7F2] p-6 hover:border-[#101828]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#101828] text-[#C8F36B]">
                <Sparkles className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                Nexus Experience Lab
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#667085]">
                Speaker Booth speaking tips, LinkedIn Career Studio, and the
                interactive Growth Journey Simulator demo.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] group-hover:text-[#7167E8]">
                Open Lab <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/launchpad"
              className="card-interactive group flex h-full flex-col rounded-[20px] border border-[#E4E7EC] bg-[#F6F7F2] p-6 hover:border-[#101828]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7167E8] text-white">
                <Rocket className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                Startup &amp; Learning Hub
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#667085]">
                Startup Launchpad pitch form, Mind Nutrients cohort application,
                and invite-only Blueprint Syndicate clarity.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] group-hover:text-[#7167E8]">
                Visit Launchpad <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/community"
              className="card-interactive group flex h-full flex-col rounded-[20px] border border-[#E4E7EC] bg-[#F6F7F2] p-6 hover:border-[#101828]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C8F36B] text-[#101828]">
                <Users className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                Community Showcase
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#667085]">
                Explore verified workshops, debates, Connect Circles, and
                networking formats without fabricated stock photos.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] group-hover:text-[#7167E8]">
                Explore Showcase <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </Container>
      </section>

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
                Join the community or start a collaboration.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Enter InteractUp&apos;s public WhatsApp community, browse active
                pathways, or try the official 30-second Speaker Booth.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                external
                variant="primary"
                size="lg"
              >
                Join Official Community
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="/explore" variant="outlineLight" size="lg">
                Explore Opportunities
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
