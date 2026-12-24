import { ArrowRight, ArrowUpRight, Mic, Sparkles, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CareerStudio } from "@/components/experience-lab/CareerStudio";
import { GrowthSimulator } from "@/components/experience-lab/GrowthSimulator";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Nexus Experience Lab",
  description:
    "Practice with InteractUp's official 30-second Speaker Booth, draft LinkedIn achievements in Career Studio, and explore the Growth Journey Simulator demo.",
  path: "/experience-lab",
});

const SPEAKING_TIPS = [
  {
    title: "Lead with one clear point",
    description:
      "In a 30-second speaking window, open immediately with your main idea instead of long preambles.",
  },
  {
    title: "Back it up with one example",
    description:
      "Anchor your point with a single concrete scenario, story, or observation listeners can picture.",
  },
  {
    title: "Close cleanly",
    description:
      "End with one crisp takeaway sentence so your thought lands clearly before the timer ends.",
  },
];

export default function ExperienceLabPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Nexus Experience Lab
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Practice speaking, shape your story, and map your growth
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            One interactive space linking InteractUp&apos;s official 30-second
            Speaker Booth with our client-side Career Studio and Growth Journey
            Simulator demonstration.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              href={OFFICIAL_LINKS.speakerBooth}
              external
              variant="primary"
              size="lg"
            >
              Open 30-sec Speaker Booth
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href="#career-studio" variant="secondary" size="lg">
              Career Studio
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#growth-simulator" variant="secondary" size="lg">
              Growth Simulator
            </Button>
          </div>
        </Container>
      </section>

      {/* Official Speaker Booth Integration */}
      <section className="border-b border-[#E2DDD3] bg-white py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A3C34]">
                <Mic className="h-4 w-4" />
                Speaking Development
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1A3C34]">
                Start with InteractUp&apos;s official 30-second Speaker Booth
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#525B56]">
                Rather than duplicating an existing working tool, Experience Lab
                routes you straight to the official Speaker Booth at{" "}
                <strong className="font-medium text-[#1A3C34]">
                  interactup.in/booth
                </strong>{" "}
                to sharpen concise thinking for interviews, debates, and pitches.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={OFFICIAL_LINKS.speakerBooth}
                  external
                  variant="dark"
                  size="md"
                >
                  Launch Official Speaker Booth
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href="/programs/inspiretalk" variant="secondary" size="md">
                  Explore InspireTalk
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
              {SPEAKING_TIPS.map((tip, idx) => (
                <div
                  key={tip.title}
                  className="rounded-[18px] border border-[#E2DDD3] bg-[#F8F6F1] p-5"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#C98A2E]/35 bg-[#F7EFE1] text-xs font-bold text-[#8C5C14]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-[#1A3C34]">
                    {tip.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525B56]">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Career Studio */}
      <section id="career-studio" className="scroll-mt-24 py-14 sm:py-16">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Feature 2 • Career Studio"
              title="Articulate real achievements clearly"
              description="Draft authentic LinkedIn posts using transparent, deterministic templates that keep you in full editorial control."
            />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3C34]">
              <Sparkles className="h-4 w-4" />
              Zero AI API • Editable Output
            </span>
          </div>
          <CareerStudio />
        </Container>
      </section>

      {/* Growth Journey Simulator */}
      <section
        id="growth-simulator"
        className="scroll-mt-24 border-t border-[#E2DDD3] bg-[#F8F6F1] py-14 sm:py-16"
      >
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Feature 3 • Interactive Demo"
              title="Visualize a steady participation journey"
              description="Test how milestones build across five symbolic stages — strictly a demonstration with no official certificates or credentials."
            />
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3C34]">
              <TrendingUp className="h-4 w-4" />
              Local State Only
            </span>
          </div>
          <GrowthSimulator />
        </Container>
      </section>
    </>
  );
}
