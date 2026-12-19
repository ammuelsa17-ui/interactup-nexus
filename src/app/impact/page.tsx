import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMPACT_METRICS } from "@/data/impact";
import { SITE_META } from "@/lib/constants";

export const metadata = {
  title: "Community Impact",
  description:
    "Organization-reported community metrics and ecosystem reach across InteractUp's 13 specialized initiatives.",
};

const IMPACT_THEMES = [
  {
    title: "Voice & Confidence",
    description:
      "Through InspireTalk, Fluency & Weekend Sessions, Theatre Group, and the 30-second Speaker Booth, students build practical communication habits.",
    stat: "120+ showcases reported",
  },
  {
    title: "Real-World Exposure",
    description:
      "Live Projects connect youth energy with structured mystery audits, fixed asset audits, stock audits, and youth research.",
    stat: "Cross-campus execution",
  },
  {
    title: "Ecosystem Depth",
    description:
      "Rather than a single club, InteractUp operates 13 specialized initiatives supporting careers, entrepreneurship, wellbeing, and global perspective.",
    stat: "13+ core ecosystems",
  },
];

export default function ImpactPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-16 text-white sm:py-20">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Impact & Transparency
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Measuring reach with clarity and honesty
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We preserve InteractUp&apos;s published milestones while clearly
            labeling organization-reported figures — without fabricating campus
            maps or unverified testimonials.
          </p>
        </Container>
      </section>

      <section className="border-b border-[#E4E7EC] bg-white py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="rounded-[18px] border border-[#E4E7EC] bg-[#F6F7F2] p-6"
              >
                <span className="text-3xl font-bold text-[#101828] sm:text-4xl">
                  {metric.value.toLocaleString("en-IN")}
                  <span className="text-[#7167E8]">{metric.suffix}</span>
                </span>
                <p className="mt-2 text-sm font-semibold text-[#101828]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[#667085]">{metric.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#667085]">
            Disclosure: {SITE_META.disclaimer}
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Three Pillars of Outcomes"
            title="Where community effort compounds"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {IMPACT_THEMES.map((theme) => (
              <div
                key={theme.title}
                className="flex flex-col rounded-[20px] border border-[#E4E7EC] bg-white p-7"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7167E8]">
                  {theme.stat}
                </span>
                <h2 className="mt-3 text-xl font-semibold text-[#101828]">
                  {theme.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#667085]">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/programs" variant="dark" size="md">
              Explore all 13 initiatives
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/colleges" variant="secondary" size="md">
              Partner as a college
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
