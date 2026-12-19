import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { CollegeBenefitsExplorer } from "@/components/colleges/CollegeBenefitsExplorer";
import { INITIATIVES } from "@/data/initiatives";

export const metadata = {
  title: "For Colleges & Institutions",
  description:
    "Explore seven college partnership benefits: competitions, R&D integration, live projects, internships, international delegation exposure, immersion programs, and partner-disclosed perks.",
};

export default function CollegesPage() {
  const collegeInitiatives = INITIATIVES.filter((i) =>
    i.audience.includes("college")
  );

  return (
    <>
      <section className="bg-[#101828] bg-grid-dark bg-grain py-16 text-white sm:py-20">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Institutional Portal
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Bring structured youth leadership and live exposure to your campus
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Explore seven institutional partnership benefits spanning campus
            competitions, research integration, live projects, internships,
            international exposure, immersion programs, and partner-disclosed
            benefits.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="/contact" variant="primary" size="lg">
              Send Partnership Enquiry
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/partners" variant="outlineLight" size="lg">
              View Corporate Tracks
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-[#E4E7EC] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Seven Partnership Benefits"
            title="Interactive campus collaboration timeline"
            description="Select any benefit below to inspect how institutions collaborate with InteractUp across the academic year."
          />
          <div className="mt-10">
            <CollegeBenefitsExplorer />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Campus-Ready Ecosystems"
            title="Initiatives suited for college collaboration"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {collegeInitiatives.map((item) => (
              <ProgramCard key={item.id} initiative={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
