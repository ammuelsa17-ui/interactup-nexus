import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PARTNER_CAPABILITIES } from "@/data/impact";

export const metadata = {
  title: "Corporate Partnerships",
  description:
    "Explore mystery audits, fixed asset audits, stock audits, youth research, campus activations, and brand collaborations with InteractUp.",
};

export default function PartnersPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-16 text-white sm:py-20">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Corporate Partner Portal
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Applied youth execution for audits, research, and campus reach
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Collaborate with InteractUp&apos;s organized student and young
            professional network across structured field audits, youth insights,
            and authentic brand engagements.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href="/contact" variant="primary" size="lg">
              Discuss a Collaboration
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/programs/live-projects" variant="outlineLight" size="lg">
              View Live Projects Track
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Capabilities"
            title="Six structured partner engagement tracks"
            description="Based on project tracks published on InteractUp's official platform."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARTNER_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="flex flex-col rounded-[20px] border border-[#E4E7EC] bg-white p-7"
              >
                <Badge variant="violet" className="self-start">
                  {cap.tag}
                </Badge>
                <h2 className="mt-4 text-xl font-semibold text-[#101828]">
                  {cap.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#667085]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-[24px] border border-white/10 bg-[#101828] p-8 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Need a custom youth engagement or audit scope?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Share your target regions, timeline, and deliverables via our
                  enquiry composer to prepare a structured brief.
                </p>
              </div>
              <Button href="/contact" variant="primary" size="lg" className="shrink-0">
                Start Corporate Enquiry
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
