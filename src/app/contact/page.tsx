import { ArrowUpRight, Globe, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { OFFICIAL_LINKS, SITE_META } from "@/lib/constants";

export const metadata = {
  title: "Contact & Partnership Enquiry",
  description:
    "Connect with InteractUp through its official public WhatsApp community and website for college chapters, corporate collaborations, or community participation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-14 text-white sm:py-16">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Get Involved
          </Badge>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Start a conversation or partnership enquiry
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
            Reach out for campus chapters, corporate audits, youth research, or
            guidance on which of the 13 initiatives fits you best.
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>

            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-[20px] border border-[#E4E7EC] bg-white p-6">
                <h2 className="text-base font-semibold text-[#101828]">
                  Official channels
                </h2>
                <p className="mt-1.5 text-sm text-[#667085]">
                  Direct links to verified public InteractUp destinations.
                </p>

                <ul className="mt-5 space-y-3 text-sm">
                  <li>
                    <a
                      href={OFFICIAL_LINKS.whatsappCommunity}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#B7E554] bg-[#C8F36B] px-4 py-3 font-semibold text-[#101828] transition-colors hover:bg-[#B7E554]"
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
                      className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] px-4 py-3 font-medium text-[#101828] transition-colors hover:border-[#7167E8]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Globe className="h-4 w-4 text-[#7167E8]" />
                        interactup.in
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#667085]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.speakerBooth}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] px-4 py-3 font-medium text-[#101828] transition-colors hover:border-[#7167E8]"
                    >
                      <span>Speaker Booth (/booth)</span>
                      <ArrowUpRight className="h-4 w-4 text-[#667085]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] px-4 py-3 font-medium text-[#101828] transition-colors hover:border-[#7167E8]"
                    >
                      <span>LinkedIn Company Page</span>
                      <ArrowUpRight className="h-4 w-4 text-[#667085]" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={OFFICIAL_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] px-4 py-3 font-medium text-[#101828] transition-colors hover:border-[#7167E8]"
                    >
                      <span>Instagram (@interactup.in)</span>
                      <ArrowUpRight className="h-4 w-4 text-[#667085]" />
                    </a>
                  </li>
                </ul>

                <p className="mt-5 border-t border-[#E4E7EC] pt-4 text-xs leading-relaxed text-[#667085]">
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
