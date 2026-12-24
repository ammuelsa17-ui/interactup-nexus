import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { getInitiativeBySlug, INITIATIVES } from "@/data/initiatives";
import { AUDIENCE_LABELS, OFFICIAL_LINKS } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INITIATIVES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = getInitiativeBySlug(slug);
  if (!initiative) {
    return { title: "Program Not Found" };
  }
  return buildPageMetadata({
    title: initiative.title,
    description: initiative.shortTagline,
    path: `/programs/${initiative.slug}`,
  });
}

const STYLE_LABELS = {
  "drop-in": "Light & flexible entry",
  structured: "Structured cohorts & forums",
  "hands-on": "Applied projects & co-creation",
} as const;

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = getInitiativeBySlug(slug);

  if (!initiative) {
    notFound();
  }

  const related = INITIATIVES.filter(
    (i) => i.category === initiative.category && i.id !== initiative.id
  ).slice(0, 3);

  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 text-[#1A3C34] sm:py-16">
        <Container>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B56] transition-colors hover:text-[#1A3C34]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all 13 programs
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Badge variant="lime">{initiative.category}</Badge>
            <Badge variant="light">{initiative.format}</Badge>
            {initiative.slug === "mind-nutrients" && (
              <Badge variant="amber">Invite-only · Apply for Invitation</Badge>
            )}
            {initiative.slug === "blueprint-syndicate" && (
              <Badge variant="amber">Invite-Only / Curated</Badge>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {initiative.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            {initiative.shortTagline}
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main column */}
            <div className="lg:col-span-8">
              <div className="rounded-[22px] border border-[#E2DDD3] bg-white p-7 sm:p-8">
                <h2 className="text-xl font-semibold text-[#1A3C34]">
                  About this initiative
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#525B56]">
                  {initiative.description}
                </p>

                <h3 className="mt-8 text-lg font-semibold text-[#1A3C34]">
                  Key benefits & focus areas
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {initiative.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E2DDD3] bg-[#F8F6F1] p-4 text-sm text-[#1A3C34]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-xl border border-[#E2DDD3] bg-[#F8F6F1] px-4 py-3 text-xs text-[#525B56]">
                  Schedule and cohort timing vary by cycle. Check InteractUp&apos;s
                  official public WhatsApp community or interactup.in for the
                  latest confirmed session updates.
                </p>
              </div>
            </div>

            {/* Sidebar metadata & CTA */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-[22px] border border-[#E2DDD3] bg-white p-6">
                <h2 className="text-base font-semibold text-[#1A3C34]">
                  Quick overview
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
                    <div>
                      <dt className="text-xs text-[#525B56]">Format</dt>
                      <dd className="font-medium text-[#1A3C34]">
                        {initiative.format}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
                    <div>
                      <dt className="text-xs text-[#525B56]">
                        Engagement style
                      </dt>
                      <dd className="font-medium text-[#1A3C34]">
                        {STYLE_LABELS[initiative.engagementStyle]}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
                    <div>
                      <dt className="text-xs text-[#525B56]">Best suited for</dt>
                      <dd className="mt-1 flex flex-wrap gap-1.5">
                        {initiative.audience.map((aud) => (
                          <span
                            key={aud}
                            className="rounded-md bg-[#F8F6F1] px-2.5 py-1 text-xs font-medium text-[#1A3C34]"
                          >
                            {AUDIENCE_LABELS[aud] ?? aud}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#E2DDD3] pt-6">
                  <Button
                    href={OFFICIAL_LINKS.whatsappCommunity}
                    external
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Join Official Community
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                  {initiative.officialUrl &&
                    initiative.officialUrl !== OFFICIAL_LINKS.whatsappCommunity && (
                      <Button
                        href={initiative.officialUrl}
                        external
                        variant="secondary"
                        size="md"
                        className="w-full"
                      >
                        Open Official Resource
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    )}
                  <Button
                    href="/contact"
                    variant="ghost"
                    size="md"
                    className="w-full"
                  >
                    Prepare partnership enquiry
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {/* Related initiatives */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-semibold tracking-tight text-[#1A3C34]">
                More in {initiative.category}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProgramCard key={item.id} initiative={item} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
