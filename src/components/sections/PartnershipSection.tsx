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
          <div className="flex flex-col rounded-[24px] border border-[#E4E7EC] bg-white p-7 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7167E8]/12 text-[#7167E8]">
              <GraduationCap className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-[#101828]">
              For Colleges & Institutions
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#667085]">
              Launch campus chapters, host structured public-speaking and debate
              competitions, and open internship and live project pathways for
              your students.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-[#101828]">
              {[
                "Campus chapters & student community onboarding",
                "InspireTalk speaking showcases & competitions",
                "Live project & internship-readiness exposure",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7167E8]" />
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

          {/* Corporate Partner card */}
          <div className="flex flex-col rounded-[24px] border border-white/10 bg-[#101828] p-7 text-white sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8F36B]/15 text-[#C8F36B]">
              <Building2 className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
              For Companies & Brands
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Tap into a disciplined youth network for field audits, structured
              research, and campus activations coordinated through InteractUp.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {PARTNER_CAPABILITIES.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-white"
                >
                  {cap.title}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="/partners" variant="primary" size="md">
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
