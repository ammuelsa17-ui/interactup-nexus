import { ArrowRight, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GOVERNANCE_ROLES } from "@/data/institutional";

export const metadata = {
  title: "Leadership & Community Structure",
  description:
    "Overview of InteractUp's national coordination, initiative stewards, and campus chapter leadership structure.",
};

export default function LeadershipPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Leadership &amp; Governance
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Organisational structure and campus leadership
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            Outlining how national coordination, initiative leads, and campus
            chapters connect—without publishing unapproved names, biographies,
            or photographs.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Three-Tier Coordination"
            title="How leadership operates across InteractUp"
            description="Individual headshots, biographies, and governance terms will be added upon formal leadership sign-off."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GOVERNANCE_ROLES.map((role) => (
              <div
                key={role.title}
                className="flex flex-col rounded-lg border border-[#E2DDD3] bg-white p-7"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded border border-[#E2DDD3] bg-[#EAF0EC] text-[#1A3C34]">
                  <Users className="h-5 w-5" />
                </span>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A3C34]">
                  {role.tier}
                </p>
                <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#1A3C34]">
                  {role.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B56]">
                  {role.description}
                </p>
                <p className="mt-5 border-t border-[#E2DDD3] pt-4 text-xs font-medium text-[#666F69]">
                  {role.status}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
              Profile Readiness Standard
            </p>
            <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#1A3C34]">
              Verified leadership profiles &amp; consent-cleared headshots
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-[#525B56]">
              Individual Founder and National Core Committee profiles will be
              published once verified role titles, approved biographies, and
              consent-cleared photographs are supplied by InteractUp leadership.
              Reach out via the institutional enquiry flow or official WhatsApp
              community to connect with current coordinators.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/colleges#chapter-enquiry" variant="primary" size="md">
                Start a Campus Chapter
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/community" variant="secondary" size="md">
                View Community Showcase
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
