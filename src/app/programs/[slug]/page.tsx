import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Layers, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { getInitiativeBySlug, INITIATIVES } from "@/data/initiatives";
import { AUDIENCE_LABELS } from "@/lib/constants";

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
  return {
    title: initiative.title,
    description: initiative.shortTagline,
  };
}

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

  const commitmentLabel =
    initiative.commitment === "low"
      ? "1–2 hours / week"
      : initiative.commitment === "medium"
        ? "3–5 hours / week"
        : "6+ hours / week";

  return (
    <>
      <section className="bg-[#101828] bg-grid-dark py-14 text-white sm:py-16">
        <Container>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-[#C8F36B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all 13 programs
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Badge variant="lime">{initiative.category}</Badge>
            <Badge variant="dark" className="border-white/20 bg-white/5 text-white">
              {initiative.format}
            </Badge>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {initiative.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {initiative.shortTagline}
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main column */}
            <div className="lg:col-span-8">
              <div className="rounded-[22px] border border-[#E4E7EC] bg-white p-7 sm:p-8">
                <h2 className="text-xl font-semibold text-[#101828]">
                  About this initiative
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#667085]">
                  {initiative.description}
                </p>

                <h3 className="mt-8 text-lg font-semibold text-[#101828]">
                  Key benefits & outcomes
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {initiative.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] p-4 text-sm text-[#101828]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7167E8]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar metadata & CTA */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-[22px] border border-[#E4E7EC] bg-white p-6">
                <h2 className="text-base font-semibold text-[#101828]">
                  Quick overview
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#7167E8]" />
                    <div>
                      <dt className="text-xs text-[#667085]">Format</dt>
                      <dd className="font-medium text-[#101828]">
                        {initiative.format}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7167E8]" />
                    <div>
                      <dt className="text-xs text-[#667085]">
                        Typical commitment
                      </dt>
                      <dd className="font-medium text-[#101828]">
                        {commitmentLabel}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#7167E8]" />
                    <div>
                      <dt className="text-xs text-[#667085]">Best suited for</dt>
                      <dd className="mt-1 flex flex-wrap gap-1.5">
                        {initiative.audience.map((aud) => (
                          <span
                            key={aud}
                            className="rounded-md bg-[#F6F7F2] px-2.5 py-1 text-xs font-medium text-[#101828]"
                          >
                            {AUDIENCE_LABELS[aud] ?? aud}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#E4E7EC] pt-6">
                  {initiative.officialUrl && (
                    <Button
                      href={initiative.officialUrl}
                      external
                      variant="primary"
                      size="md"
                      className="w-full"
                    >
                      Open Official Channel
                      <ArrowUpRight className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    href="/contact"
                    variant="secondary"
                    size="md"
                    className="w-full"
                  >
                    Ask about this program
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {/* Related initiatives */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-semibold tracking-tight text-[#101828]">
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
