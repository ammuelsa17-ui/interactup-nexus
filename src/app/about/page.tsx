import { ArrowRight, Compass, Layers, ShieldCheck, Mic } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_META } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About InteractUp",
  description:
    "Mission, vision, core values, practical speaking formats, and transparency standards behind InteractUp's public platform.",
  path: "/about",
});

const CORE_VALUES = [
  {
    title: "Learning by doing",
    description:
      "Skills grow through debates, simulations, pitches, and field assignments—not passive attendance.",
  },
  {
    title: "Institutional trust",
    description:
      "Honest disclosures, clear definitions behind metrics, and respect for partner college standards.",
  },
  {
    title: "Peer accountability",
    description:
      "Constructive feedback loops that help students and young professionals sharpen clarity together.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            About InteractUp
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            One accessible digital home for youth growth and collaboration
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            InteractUp brings communication, leadership, career readiness,
            applied industry exposure, and community innovation under one clear
            institutional framework—preserving all existing initiatives with
            clearer information architecture and genuine interactive discovery.
          </p>
        </Container>
      </section>

      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-7">
              <Compass className="h-6 w-6 text-[#1A3C34]" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                Mission &amp; Vision
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                Connect students, young professionals, colleges, brands, and
                founders through practical speaking, career, entrepreneurship,
                and community ecosystems.
              </p>
            </div>

            <div className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-7">
              <Layers className="h-6 w-6 text-[#1A3C34]" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                What Makes It Different
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                Combines 13 specialized peer initiatives with institutional
                formats like the University Immersion Programme and applied
                corporate field audits.
              </p>
            </div>

            {/* Verified organisational differentiator */}
            <div className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-7">
              <Mic className="h-6 w-6 text-[#1A3C34]" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                Structured Speaking &amp; Peer Practice
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                From 30-second Speaker Booth prompts to debates, Mock Press,
                and Leadership Talks, participants build confidence through
                regular guided practice alongside peers.
              </p>
            </div>

            <div className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-7">
              <ShieldCheck className="h-6 w-6 text-[#1A3C34]" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                Scope &amp; Integrity
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                {SITE_META.roundNote} No fake testimonials, fabricated dates, or
                simulated form submissions are included.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Core Values" title="Principles guiding every programme" />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_VALUES.map((val) => (
              <div key={val.title} className="rounded-lg border border-[#E2DDD3] bg-white p-6">
                <h3 className="text-base font-semibold text-[#1A3C34]">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525B56]">{val.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-[#E2DDD3] bg-white p-6 sm:p-7">
            <h3 className="font-serif text-xl font-semibold text-[#1A3C34]">
              Organisational Identity &amp; Legal Transparency
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#525B56]">
              Public name: <strong className="text-[#1A3C34]">InteractUp</strong>.
              Formal legal entity classification, registration details (if
              applicable), and founding year are intentionally held for
              verified leadership confirmation rather than assumed as an NGO,
              Section 8 company, Trust, or Society.
            </p>
          </div>

          {/* RESTORED original Explore Opportunities + Contact InteractUp CTAs alongside Leadership */}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/explore" variant="primary" size="md">
              Explore Opportunities
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/leadership" variant="dark" size="md">
              Leadership &amp; Structure
            </Button>
            <Button href="/contact" variant="secondary" size="md">
              Contact InteractUp
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
