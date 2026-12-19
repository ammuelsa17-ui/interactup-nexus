import { ArrowRight, GraduationCap, Trophy, Briefcase, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { INITIATIVES } from "@/data/initiatives";

export const metadata = {
  title: "For Colleges & Institutions",
  description:
    "Partner with InteractUp for campus chapters, competitions, live campus projects, and student readiness pathways.",
};

const COLLEGE_PILLARS = [
  {
    icon: Users,
    title: "Campus Chapters",
    description:
      "Establish structured InteractUp student circles that nurture peer accountability, communication, and leadership across departments.",
  },
  {
    icon: Trophy,
    title: "Competitions & Showcases",
    description:
      "Co-host InspireTalk sessions, debates, and speaking showcases designed to elevate student confidence and stage readiness.",
  },
  {
    icon: Briefcase,
    title: "Campus Live Projects",
    description:
      "Connect student teams to applied execution sprints, field audits, and youth research collaborations.",
  },
  {
    icon: GraduationCap,
    title: "Internship Pathways",
    description:
      "Support career preparedness through LinkedIn branding clinics, fluency practice, and industry-facing peer exposure.",
  },
];

export default function CollegesPage() {
  const collegeInitiatives = INITIATIVES.filter((i) =>
    i.audience.includes("college")
  );

  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-16 text-white sm:py-20">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Institutional Portal
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Bring structured youth leadership and live exposure to your campus
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Partner with InteractUp across campus chapters, speaking showcases,
            applied student projects, and career-readiness ecosystems.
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
            eyebrow="Institutional Benefits"
            title="Four ways campuses collaborate with InteractUp"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COLLEGE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[18px] border border-[#E4E7EC] bg-[#F6F7F2] p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#7167E8] border border-[#E4E7EC]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold text-[#101828]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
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
