import { AlertCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMPACT_METRICS } from "@/data/impact";
import {
  ANNUAL_IMPACT_FRAMEWORK,
  EXCLUDED_CLAIMS,
  IMPACT_METHODOLOGY,
} from "@/data/institutional";
import { SITE_META } from "@/lib/constants";

export const metadata = {
  title: "Community Impact & Methodology",
  description:
    "Organization-reported community metrics, three outcome pillars, measurement definitions, and credibility disclosures for InteractUp.",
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
    stat: "13 specialized initiatives",
  },
];

export default function ImpactPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Impact &amp; Transparency
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Measuring reach with clarity, context, and honesty
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            We preserve InteractUp&apos;s published milestones while clearly
            labeling organization-reported figures, documenting measurement
            context, and withholding unverified claims pending review.
          </p>
        </Container>
      </section>

      {/* RESTORED: Original 4 visual IMPACT_METRICS cards */}
      <section className="border-b border-[#E2DDD3] bg-white py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-6"
              >
                <span className="font-serif text-3xl font-bold text-[#1A3C34] sm:text-4xl">
                  {metric.value.toLocaleString("en-IN")}
                  <span className="text-[#1A3C34]">{metric.suffix}</span>
                </span>
                <p className="mt-2 text-sm font-semibold text-[#1A3C34]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[#666F69]">{metric.note}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#525B56]">
            Disclosure: {SITE_META.disclaimer}
          </p>
        </Container>
      </section>

      {/* RESTORED: Original 3 Pillars of Outcomes (IMPACT_THEMES) */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Three Pillars of Outcomes"
            title="Where community effort compounds"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {IMPACT_THEMES.map((theme) => (
              <div
                key={theme.title}
                className="flex flex-col rounded-lg border border-[#E2DDD3] bg-white p-7"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A3C34]">
                  {theme.stat}
                </span>
                <h2 className="mt-3 font-serif text-xl font-semibold text-[#1A3C34]">
                  {theme.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B56]">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* NEW: Metric definitions & measurement context table */}
      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Methodology & Source Context"
            title="How published figures should be interpreted"
          />
          <div className="mt-10 overflow-x-auto rounded-lg border border-[#E2DDD3]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#1A3C34] text-white">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Metric</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Context &amp; Measurement Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3] bg-white">
                {IMPACT_METHODOLOGY.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-5 py-4 font-semibold text-[#1A3C34]">{row.metric}</td>
                    <td className="px-5 py-4">
                      <Badge variant="teal">{row.status}</Badge>
                    </td>
                    <td className="px-5 py-4 text-[#525B56]">{row.context}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* NEW: Credibility Governance */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Credibility Governance"
            title="Claims intentionally excluded pending review"
            description="To protect institutional credibility for college principals and corporate partners, the following items from public listings are not promoted here."
          />
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXCLUDED_CLAIMS.map((entry) => (
              <div key={entry.item} className="rounded-lg border border-[#E2DDD3] bg-white p-6">
                <AlertCircle className="h-5 w-5 text-[#92400E]" />
                <h2 className="mt-3 text-base font-semibold text-[#1A3C34]">
                  {entry.item}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#525B56]">
                  {entry.reason}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-[#E2DDD3] bg-white p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
              Publication Framework
            </p>
            <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1A3C34]">
              Annual Impact Report Structure
            </h3>
            <p className="mt-2 max-w-3xl text-sm text-[#525B56]">
              Approved annual reports will be published here only after
              methodology, reporting period, sample sizes, participation
              records, and verified outcomes are supplied by InteractUp
              leadership.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ANNUAL_IMPACT_FRAMEWORK.map((item) => (
                <div
                  key={item.section}
                  className="rounded border border-[#E2DDD3] bg-[#F8F6F1] p-4"
                >
                  <p className="text-xs font-semibold text-[#1A3C34]">
                    {item.section}
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#525B56]">
                    {item.detail}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#8C5C14]">
                    {item.status}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/programs" variant="dark" size="md">
                Explore all 13 initiatives
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/colleges" variant="secondary" size="md">
                Partner as a college
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
