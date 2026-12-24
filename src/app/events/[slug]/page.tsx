import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import { ALL_EVENT_ITEMS } from "@/data/institutional";
import { OFFICIAL_MEDIA_PATHS, resolveOfficialImageEntry } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return ALL_EVENT_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = ALL_EVENT_ITEMS.find((e) => e.slug === slug);
  if (!ev) return { title: "Event Not Found" };
  return buildPageMetadata({
    title: ev.title,
    description: ev.summary,
    path: `/events/${ev.slug}`,
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = ALL_EVENT_ITEMS.find((e) => e.slug === slug);
  if (!ev) notFound();
  const primaryPhotoPath =
    ev.photoPath ?? OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug);

  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 text-[#1A3C34] sm:py-16">
        <Container>
          <Link
            href="/events"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B56] hover:text-[#8C5C14]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events &amp; Media Centre
          </Link>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
              {ev.category}
            </Badge>
            <Badge variant="dark" className="border-[#C9C3B6] bg-white text-[#1A3C34]">
              {ev.status}
            </Badge>
          </div>
          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
            {ev.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56]">
            {ev.summary}
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="rounded-lg border border-[#E2DDD3] bg-white p-7">
                <h2 className="font-serif text-2xl font-semibold text-[#1A3C34]">
                  Activities &amp; Format
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#1C1E1C]">
                  {ev.activities.map((act) => (
                    <li key={act} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3C34]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {ev.audienceValue && (
                <div className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C5C14]">
                    Why This Format Matters
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1E1C]">
                    {ev.audienceValue}
                  </p>
                </div>
              )}

              <div className="rounded-lg border border-[#E2DDD3] bg-white p-7">
                <h2 className="font-serif text-2xl font-semibold text-[#1A3C34]">
                  Showcase &amp; Session Recap
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#666F69]">
                  Published event materials and session highlights for this
                  InteractUp format.
                </p>
                <div className="mt-5 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                  <div
                    className={
                      resolveOfficialImageEntry(
                        primaryPhotoPath,
                        ev.slug === "university-immersion-new-delhi"
                          ? OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto
                          : undefined
                      )?.meta?.orientation === "portrait"
                        ? "mx-auto flex w-full max-w-[300px] items-center sm:mx-0 sm:max-w-none sm:justify-center sm:rounded-[4px] sm:border sm:border-[#E2DDD3] sm:bg-[#F8F6F1] sm:p-4"
                        : "flex w-full items-stretch"
                    }
                  >
                    <OfficialMediaSlot
                      kind="photo"
                      fit="auto"
                      tone={
                        ev.slug === "the-intense-speaking-battle" ||
                        ev.slug === "leadership-talks-bain"
                          ? "dark"
                          : "light"
                      }
                      src={primaryPhotoPath}
                      fallbackSrc={
                        ev.slug === "university-immersion-new-delhi"
                          ? OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto
                          : undefined
                      }
                      fallbackVisual={
                        ev.slug === "university-immersion-new-delhi" ? (
                          <EditorialVisual variant="immersion" className="h-full" />
                        ) : ev.slug === "mock-press-and-jam" ? (
                          <EditorialVisual variant="mock-press-jam" className="h-full" />
                        ) : ev.slug === "consulting-pitch-extempore" ? (
                          <EditorialVisual variant="consulting-pitch" className="h-full" />
                        ) : undefined
                      }
                      alt={
                        ev.slug === "leadership-talks-bain"
                          ? "Official event poster for Leadership Talk: Breaking Myths, Building Leaders, featuring the VP of Bain & Company"
                          : `${ev.title} — Official Event Poster`
                      }
                      label={ev.title}
                      caption={ev.status}
                      className="max-w-[280px] sm:max-w-[290px]"
                    />
                  </div>
                  <OfficialMediaSlot
                    kind="video"
                    src={OFFICIAL_MEDIA_PATHS.events.videoBySlug(ev.slug)}
                    fallbackSrc={
                      ev.slug === "university-immersion-new-delhi"
                        ? OFFICIAL_MEDIA_PATHS.immersion.overviewVideo
                        : undefined
                    }
                    posterSrc={primaryPhotoPath}
                    fallbackVisual={
                      <EditorialVisual variant="video-coming-soon" className="h-full" />
                    }
                    alt={`${ev.title} — Session Recap Video`}
                    label={`${ev.title} — Video Recap`}
                    caption="Recorded highlights will appear here once published."
                    className="h-full min-h-[260px]"
                  />
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-lg border border-[#E2DDD3] bg-white p-6 space-y-4">
                <h2 className="text-base font-semibold text-[#1A3C34]">
                  Event Details
                </h2>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-[#666F69]">Source</dt>
                    <dd className="font-medium text-[#1C1E1C]">{ev.sourceLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#666F69]">Date &amp; Location</dt>
                    <dd className="font-medium text-[#1C1E1C]">
                      Confirmed per edition
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#666F69]">Edition Notes</dt>
                    <dd className="text-xs leading-relaxed text-[#525B56]">
                      {ev.outcomes}
                    </dd>
                  </div>
                </dl>
                <div className="pt-2 flex flex-col gap-2.5">
                  <Button href="/colleges#chapter-enquiry" variant="primary" size="md" className="w-full">
                    Host on Your Campus
                  </Button>
                  <Button href="/partners#corporate-enquiry" variant="secondary" size="md" className="w-full">
                    Partner on Future Editions
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
