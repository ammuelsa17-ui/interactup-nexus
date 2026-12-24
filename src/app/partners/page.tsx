import { ArrowRight, FileCheck2, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CorporateEnquiryForm } from "@/components/forms/CorporateEnquiryForm";
import { PARTNER_CAPABILITIES } from "@/data/impact";
import {
  CASE_STUDY_TEMPLATE_FIELDS,
  CORPORATE_OPPORTUNITIES,
} from "@/data/institutional";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Corporate & Brand Partnerships",
  description:
    "Explore mystery audits, fixed asset audits, stock audits, youth research, campus activations, brand collaborations, industry talks, and career initiatives with InteractUp.",
  path: "/partners",
});

const PARTNER_VALUE = [
  "Meaningful, structured student engagement beyond passive branding",
  "Access to youth perspectives through transparent, consent-based research",
  "Campus visibility aligned with educational and skill-building outcomes",
  "Disciplined collaboration coordinated through student leadership",
];

export default function PartnersPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Corporate &amp; Brand Partnerships
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Applied youth execution for audits, research, and campus reach
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            Collaborate with InteractUp&apos;s organized student and young
            professional network across mystery audits, fixed asset audits,
            stock audits, consent-based youth research, campus activations,
            industry talks, and skill-development programmes.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#corporate-enquiry" variant="primary" size="lg">
              Submit Partnership Brief
              <ArrowRight className="h-4 w-4" />
            </Button>
            {/* RESTORED original Live Projects link */}
            <Button href="/programs/live-projects" variant="secondary" size="lg">
              View Live Projects Track
            </Button>
          </div>
        </Container>
      </section>

      {/* RESTORED: All 6 distinct original PARTNER_CAPABILITIES cards with tag badges */}
      <section className="border-b border-[#E2DDD3] bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Published Project Tracks"
            title="Six structured partner engagement tracks"
            description="Preserved directly from InteractUp's official Live Projects tracks — Fixed Asset Audits and Stock Audits retained separately."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARTNER_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="flex flex-col rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-7"
              >
                <Badge variant="teal" className="self-start">
                  {cap.tag}
                </Badge>
                <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                  {cap.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525B56]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          {/* Additional institutional collaboration formats */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CORPORATE_OPPORTUNITIES.slice(3).map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[#E2DDD3] bg-white p-6"
              >
                <Badge variant="violet">Additional Format</Badge>
                <h3 className="mt-3 text-base font-semibold text-[#1A3C34]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525B56]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-[#1A3C34]/25 bg-[#EAF0EC] p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1A3C34]" />
              <div>
                <h3 className="text-base font-semibold text-[#1A3C34]">
                  Potential value to partner organisations
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#1A3C34] sm:grid-cols-2">
                  {PARTNER_VALUE.map((val) => (
                    <li key={val}>• {val}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-[#525B56]">
                  Audience reach and business outcomes are scoped and verified
                  per engagement — never promised without supporting data.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Case Study Framework & Partner Logo Governance */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Evidence & Case Studies"
            title="Corporate case-study framework"
            description="Verified project case studies will be published using this five-part evidence standard once InteractUp leadership provides permission-cleared client records. Zero unverified outcomes or partner logos are displayed."
          />
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CASE_STUDY_TEMPLATE_FIELDS.map((field) => (
              <div
                key={field.step}
                className="rounded-lg border border-[#E2DDD3] bg-white p-5"
              >
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#8C5C14]">
                  {field.step}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#1A3C34]">
                  {field.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#525B56]">
                  {field.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-start gap-3 rounded-lg border border-[#E2DDD3] bg-white p-5 text-xs leading-relaxed text-[#525B56]">
            <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
            <p>
              <strong className="text-[#1A3C34]">Partner &amp; Client Logo Policy:</strong>{" "}
              Corporate or college logos are published only after written
              relationship verification and brand-use permission. Guest speaker
              employers featured on event posters are never represented as
              InteractUp corporate partners.
            </p>
          </div>
        </Container>
      </section>

      <section id="corporate-enquiry" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-8">
            <SectionHeading
              eyebrow="Corporate Enquiry"
              title="Scope a collaboration or field project"
              description="Share your target regions, timeline, and deliverables via our structured brief builder."
            />
          </div>
          <CorporateEnquiryForm />
        </Container>
      </section>
    </>
  );
}
