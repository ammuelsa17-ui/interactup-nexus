import { ArrowRight, Building2, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PARTNER_CAPABILITIES } from "@/data/impact";

export function PartnershipSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Colleges & Corporate Brands"
          title="Structured collaboration beyond events"
          description="InteractUp bridges campuses and industry through applied audits, youth research, speaking showcases, and campus chapters."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* College card */}
          <div className="flex flex-col rounded-[24px] border border-[#E2DDD3] bg-white p-7 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C98A2E]/35 bg-[#F7EFE1] text-[#8C5C14]">
              <GraduationCap className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#1A3C34]">
              For Colleges & Institutions
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
              Launch campus chapters, host structured public-speaking and debate
              competitions, and open internship and live project pathways for
              your students.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#1A3C34]">
              {[
                "Campus chapters & student community onboarding",
                "InspireTalk speaking showcases & competitions",
                "Live project & internship-readiness exposure",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C98A2E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href="/colleges" variant="dark" size="md">
                Explore College Portal
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Corporate Partner card — selected dark forest accent surface */}
          <div className="flex flex-col rounded-[24px] border border-[#122B25] bg-[#1A3C34] p-7 text-white sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D8B26E]/40 bg-[#122B25] text-[#D8B26E]">
              <Building2 className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-white">
              For Companies &amp; Brands
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#D9E2DC]">
              Tap into a disciplined youth network for field audits, structured
              research, and campus activations coordinated through InteractUp.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {PARTNER_CAPABILITIES.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-xl border border-white/15 bg-[#122B25] px-3 py-2.5 text-xs font-medium text-[#F8F6F1]"
                >
                  {cap.title}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button
                href="/partners"
                size="md"
                className="border-white bg-white text-[#1A3C34] hover:bg-[#F8F6F1]"
              >
                Explore Partner Portal
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
