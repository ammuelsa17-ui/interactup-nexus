import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Globe, GraduationCap, MessageCircle, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { OFFICIAL_LINKS, SITE_META } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact & Enquiries",
  description:
    "Separate contact pathways for students, colleges, corporate partners, and general enquiries at InteractUp.",
  path: "/contact",
});

const PATHWAYS = [
  {
    icon: Users,
    title: "Students & Professionals",
    description: "Join the official public WhatsApp community or explore all 13 initiatives.",
    href: "/students",
    cta: "Student pathway",
  },
  {
    icon: GraduationCap,
    title: "Colleges & Universities",
    description: "Use the dedicated institutional form for campus chapters and immersion programmes.",
    href: "/colleges#chapter-enquiry",
    cta: "College enquiry form",
  },
  {
    icon: Building2,
    title: "Corporate & Brand Partners",
    description: "Scope field audits, consent-based youth research, or campus activations.",
    href: "/partners#corporate-enquiry",
    cta: "Corporate enquiry form",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 text-[#1A3C34] sm:py-16">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Contact &amp; Enquiries
          </Badge>
          <h1 className="mt-4 max-w-2xl font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Connect through the right pathway
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#525B56]">
            Choose a dedicated enquiry route for students, colleges, corporate
            partners, or general questions.
          </p>
        </Container>
      </section>

      <section className="border-b border-[#E2DDD3] bg-white py-12">
        <Container>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PATHWAYS.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.title}
                  href={p.href}
                  className="card-interactive flex flex-col rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-6 hover:border-[#1A3C34]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded border border-[#E2DDD3] bg-white text-[#1A3C34]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 text-base font-semibold text-[#1A3C34]">{p.title}</h2>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#525B56]">{p.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A3C34]">
                    {p.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="mb-4 font-serif text-2xl font-semibold text-[#1A3C34]">
                General Enquiry Brief
              </h2>
              <EnquiryForm />
            </div>

            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-lg border border-[#E2DDD3] bg-white p-6">
                <h2 className="text-base font-semibold text-[#1A3C34]">
                  Verified public channels
                </h2>
                <p className="mt-1.5 text-sm text-[#525B56]">
                  Direct links to official InteractUp destinations.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={OFFICIAL_LINKS.whatsappCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[#1A3C34] bg-[#1A3C34] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#142F29]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-4 w-4" />
                        Official WhatsApp Community
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-4 py-3 font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Globe className="h-4 w-4 text-[#1A3C34]" />
                        interactup.in
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#666F69]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.immersion}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-4 py-3 font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
                    >
                      <span>University Immersion Page</span>
                      <ArrowUpRight className="h-4 w-4 text-[#666F69]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.speakerBooth}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-4 py-3 font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
                    >
                      <span>Speaker Booth (/booth)</span>
                      <ArrowUpRight className="h-4 w-4 text-[#666F69]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-4 py-3 font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
                    >
                      <span>LinkedIn Company Page</span>
                      <ArrowUpRight className="h-4 w-4 text-[#666F69]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-4 py-3 font-medium text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
                    >
                      <span>Instagram (@interactup)</span>
                      <ArrowUpRight className="h-4 w-4 text-[#666F69]" />
                    </a>
                  </li>
                </ul>

                <p className="mt-5 border-t border-[#E2DDD3] pt-4 text-xs leading-relaxed text-[#666F69]">
                  {SITE_META.contactDisclaimer}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
