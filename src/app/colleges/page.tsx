import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { CollegeBenefitsExplorer } from "@/components/colleges/CollegeBenefitsExplorer";
import { CollegeEnquiryForm } from "@/components/forms/CollegeEnquiryForm";
import { INITIATIVES } from "@/data/initiatives";
import {
  CHAPTER_JOURNEY,
  CHAPTER_SUPPORT_ITEMS,
  COLLEGE_RESPONSIBILITIES,
  COLLEGE_VALUE_PILLARS,
} from "@/data/institutional";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "College & University Partnerships",
  description:
    "Why establish an InteractUp campus chapter: student development, career readiness, practical learning, institutional benefits, proposed chapter support, campus-ready ecosystems, and enquiry form.",
  path: "/colleges",
});

export default function CollegesPage() {
  const collegeInitiatives = INITIATIVES.filter((i) =>
    i.audience.includes("college")
  );

  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            College &amp; University Partnerships
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Why establish an InteractUp campus chapter?
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            Rather than starting an isolated student club from scratch, a
            structured InteractUp chapter complements existing clubs, placement
            activities, and academic programmes with shared formats and national
            peer connectivity.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#chapter-enquiry" variant="primary" size="lg">
              Submit Chapter Enquiry
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/immersion" variant="secondary" size="lg">
              University Immersion Programme
            </Button>
          </div>
        </Container>
      </section>

      {/* Value Pillars A–D */}
      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Institutional Value"
            title="Four outcome areas for partner campuses"
            description="Structured to support Deans, IQAC coordinators, Placement Cells, and student councils."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COLLEGE_VALUE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-[#1A3C34] text-xs font-bold text-white">
                  {pillar.code}
                </span>
                <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                  {pillar.title}
                </h2>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#525B56]">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1A3C34]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Section E — Proposed Chapter Support */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="E — Proposed Chapter Support"
                title="What partner colleges should receive"
                description="Proposed support framework to be confirmed with InteractUp leadership before being advertised as guaranteed institutional commitments."
              />
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-[#E2DDD3] bg-white p-6 sm:p-8">
                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {CHAPTER_SUPPORT_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#1C1E1C]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-[#E2DDD3] pt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
                    College Responsibilities &amp; Commercial Clarity
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {COLLEGE_RESPONSIBILITIES.map((resp) => (
                      <div
                        key={resp.title}
                        className="rounded border border-[#E2DDD3] bg-[#F8F6F1] p-3.5"
                      >
                        <p className="text-xs font-semibold text-[#1A3C34]">
                          {resp.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#525B56]">
                          {resp.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-[#666F69]">
                    Chapter fees (free vs. paid), guaranteed campus internships,
                    R&amp;D commitments, and certificate verification portals
                    await formal leadership sign-off.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7-Step Chapter Journey */}
      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Onboarding Roadmap"
            title="Seven-step campus chapter journey"
          />
          <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHAPTER_JOURNEY.map((step) => (
              <li
                key={step.step}
                className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-5"
              >
                <span className="text-xs font-bold tracking-[0.14em] text-[#1A3C34]">
                  STEP {step.step}
                </span>
                <h3 className="mt-2.5 text-base font-semibold text-[#1A3C34]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525B56]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Interactive 7-Benefit Timeline */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Benefit Deep Dive"
            title="Explore the seven published partnership benefits"
          />
          <div className="mt-10">
            <CollegeBenefitsExplorer />
          </div>
        </Container>
      </section>

      {/* RESTORED: Campus-Ready Ecosystems (original main initiatives grid) */}
      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Campus-Ready Ecosystems"
            title="Initiatives suited for college collaboration"
            description="Existing InteractUp initiatives documented for campus chapters and institutional engagement."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {collegeInitiatives.map((item) => (
              <ProgramCard key={item.id} initiative={item} />
            ))}
          </div>
        </Container>
      </section>

      {/* Structured College Partnership Enquiry Form */}
      <section id="chapter-enquiry" className="scroll-mt-24 bg-[#F8F6F1] py-16 sm:py-20">
        <Container>
          <div className="mb-8">
            <SectionHeading
              eyebrow="Institutional Enquiry"
              title="Start a campus chapter conversation"
              description="Prepare a structured brief covering institution details, contact information, and areas of interest."
            />
          </div>
          <CollegeEnquiryForm />
        </Container>
      </section>
    </>
  );
}
