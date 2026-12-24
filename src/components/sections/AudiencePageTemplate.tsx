import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { Initiative } from "@/types";

interface AudiencePageTemplateProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string; external?: boolean };
  outcomes: { title: string; description: string }[];
  initiatives: Initiative[];
}

export function AudiencePageTemplate({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  outcomes,
  initiatives,
}: AudiencePageTemplateProps) {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            {eyebrow}
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button href={primaryCta.href} variant="primary" size="lg">
              {primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Button>
            {secondaryCta && (
              <Button
                href={secondaryCta.href}
                external={secondaryCta.external}
                variant="secondary"
                size="lg"
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </Container>
      </section>

      {/* Key outcomes */}
      <section className="border-b border-[#E2DDD3] bg-white py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {outcomes.map((item) => (
              <div
                key={item.title}
                className="rounded-[18px] border border-[#E2DDD3] bg-[#F8F6F1] p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#1A3C34]" />
                <h2 className="mt-4 text-lg font-semibold text-[#1A3C34]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525B56]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Curated initiatives */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Recommended Ecosystems"
            title="Initiatives tailored for this journey"
            description="Every program card links to full details, time commitment, and official entry channels."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((item) => (
              <ProgramCard key={item.id} initiative={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
