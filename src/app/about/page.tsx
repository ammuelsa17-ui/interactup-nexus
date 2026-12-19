import { ArrowRight, Compass, ShieldCheck, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SITE_META } from "@/lib/constants";

export const metadata = {
  title: "About InteractUp Nexus",
  description:
    "Mission, architecture, and product scope behind InteractUp Nexus — a reimagined youth opportunity and collaboration platform.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-16 text-white sm:py-20">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            About InteractUp Nexus
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            One accessible digital home for youth growth and collaboration
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            InteractUp Nexus reimagines InteractUp&apos;s public-facing presence
            with clearer information architecture, audience-specific pathways,
            and genuine interactive discovery.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-[20px] border border-[#E4E7EC] bg-white p-7">
              <Compass className="h-6 w-6 text-[#7167E8]" />
              <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                Mission & Vision
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                Connect students, young professionals, colleges, brands, and
                founders through practical speaking, career, entrepreneurship,
                and community ecosystems.
              </p>
            </div>

            <div className="rounded-[20px] border border-[#E4E7EC] bg-white p-7">
              <Layers className="h-6 w-6 text-[#7167E8]" />
              <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                Frontend-First Architecture
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                Built with Next.js App Router, TypeScript, and Tailwind CSS
                using typed local content and deterministic rule-based matching
                — zero unnecessary API latency or database sprawl.
              </p>
            </div>

            <div className="rounded-[20px] border border-[#E4E7EC] bg-white p-7">
              <ShieldCheck className="h-6 w-6 text-[#7167E8]" />
              <h2 className="mt-4 text-lg font-semibold text-[#101828]">
                Scope & Integrity
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                {SITE_META.roundNote} No fake testimonials, fabricated dates, or
                simulated form submissions are included.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/explore" variant="primary" size="md">
              Explore Opportunities
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/contact" variant="dark" size="md">
              Contact InteractUp
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
