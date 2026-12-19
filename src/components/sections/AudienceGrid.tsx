import Link from "next/link";
import { ArrowRight, GraduationCap, Briefcase, Rocket, Building2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AUDIENCE_PATHWAYS } from "@/data/audiences";

const ICONS = {
  student: GraduationCap,
  professional: Briefcase,
  founder: Rocket,
  college: Building2,
  company: Building2,
};

export function AudienceGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Four Core Pathways"
          title="Built around what you want to achieve"
          description="Whether you are stepping onto a stage for the first time, building a venture, or bringing field projects to campus, start with your tailored journey."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_PATHWAYS.map((pathway) => {
            const Icon = ICONS[pathway.id];
            return (
              <Link
                key={pathway.id}
                href={pathway.href}
                className="card-interactive group flex h-full flex-col rounded-[20px] border border-[#E4E7EC] bg-white p-6 hover:border-[#101828]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F6F7F2] text-[#101828] transition-colors group-hover:bg-[#C8F36B]">
                  <Icon className="h-5 w-5" />
                </span>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#101828]">
                  {pathway.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#7167E8]">
                  {pathway.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#667085]">
                  {pathway.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-[#E4E7EC] pt-4 text-xs text-[#101828]">
                  {pathway.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7167E8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] group-hover:text-[#7167E8]">
                  {pathway.ctaLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
