import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IMMERSION_ARENAS, IMMERSION_STAGES } from "@/data/institutional";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { OFFICIAL_MEDIA_PATHS } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "University Immersion Programme",
  description:
    "Applied simulations, facilitated debriefs, 360° behavioral observation, and faculty insights tailored for universities and colleges.",
  path: "/immersion",
});

export default function ImmersionPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Institutional Offering • New Delhi Edition
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            University Immersion Programme
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            A customizable multi-day experiential learning framework (2–7 days)
            tailored for Deans, IQAC, and Placement Cells across Management,
            Engineering, Law, and Liberal Arts cohorts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/colleges#chapter-enquiry" variant="primary" size="lg">
              Request Institutional Discussion
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href={OFFICIAL_LINKS.immersion}
              external
              variant="secondary"
              size="lg"
            >
              Visit Official Immersion Page
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-5 text-xs text-[#525B56]">
            Source: publicly documented at interactup.in/immersion.html. Pricing
            and cohort dates are confirmed directly with partner institutions.
          </p>
        </Container>
      </section>

      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Pedagogical Architecture"
            title="Four-stage experiential learning cycle"
            description="Designed to move students beyond passive lecture attendance into observable decision-making and reflection."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {IMMERSION_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-6"
              >
                <span className="text-xs font-bold tracking-[0.14em] text-[#1A3C34]">
                  STAGE {stage.step}
                </span>
                <h2 className="mt-3 font-serif text-xl font-semibold text-[#1A3C34]">
                  {stage.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Performance Arenas"
            title="Core simulation modules documented on interactup.in"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {IMMERSION_ARENAS.map((arena) => (
              <article
                key={arena.title}
                className="rounded-lg border border-[#E2DDD3] bg-white p-7"
              >
                <Badge variant="teal">{arena.category}</Badge>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1A3C34]">
                  {arena.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                  {arena.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Programme Overview"
            title="Immersion highlights and recap video"
            description="A visual overview of the New Delhi experiential learning cycle. Edition photographs and session recordings are published as cohorts conclude."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <OfficialMediaSlot
              kind="photo"
              src={OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto}
              fallbackVisual={<EditorialVisual variant="immersion" />}
              alt="InteractUp University Immersion Programme — New Delhi Edition"
              label="University Immersion Programme"
              caption="2–7 day experiential learning cycle for partner institutions."
            />
            <OfficialMediaSlot
              kind="video"
              src={OFFICIAL_MEDIA_PATHS.immersion.overviewVideo}
              posterSrc={OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto}
              fallbackVisual={<EditorialVisual variant="video-coming-soon" />}
              alt="InteractUp University Immersion Programme overview video"
              label="Programme Overview & Debrief Video"
              caption="Session highlights will appear here once published."
            />
          </div>
        </Container>
      </section>
    </>
  );
}
