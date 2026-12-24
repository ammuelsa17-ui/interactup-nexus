import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import {
  EVENTS_MEDIA_ITEMS,
  PAST_EVENTS_ARCHIVE,
} from "@/data/institutional";
import { OFFICIAL_MEDIA_PATHS, resolveOfficialImageEntry } from "@/lib/media";
import { OFFICIAL_LINKS } from "@/lib/constants";

export const metadata = {
  title: "Events & Media Centre",
  description:
    "Editorial archive of InteractUp's documented competitions, leadership talks, workshops, and immersion formats.",
};

export default function EventsPage() {
  return (
    <>
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-16 text-[#1A3C34] sm:py-20">
        <Container>
          <Badge variant="dark" className="border-[#C98A2E]/35 text-[#8C5C14]">
            Events &amp; Media Centre
          </Badge>
          <h1 className="mt-5 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Competitions, talks, workshops, and programme showcases
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525B56] sm:text-lg">
            Documented strictly from publicly available InteractUp references.
            Outdated announcements (such as May 2026 notices) are intentionally
            not presented as current events.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={OFFICIAL_LINKS.linkedin} external variant="primary" size="md">
              Follow Updates on LinkedIn
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href={OFFICIAL_LINKS.instagram} external variant="secondary" size="md">
              Instagram (@interactup)
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-8 rounded-md border border-[#E2DDD3] bg-white p-4 text-xs leading-relaxed text-[#525B56]">
            <strong className="font-semibold text-[#1A3C34]">
              Archive note:
            </strong>{" "}
            Core formats and recurring showcases appear first, followed by{" "}
            <a
              href="#past-events"
              className="font-semibold text-[#1A3C34] underline decoration-[#C98A2E] underline-offset-4 hover:text-[#8C5C14]"
            >
              Past Events &amp; Programme Highlights
            </a>
            . Historical events without confirmed edition dates are clearly
            labeled rather than presented as currently active.
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS_MEDIA_ITEMS.map((ev) => {
              const orientation = resolveOfficialImageEntry(
                OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug),
                ev.slug === "university-immersion-new-delhi"
                  ? OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto
                  : undefined
              )?.meta?.orientation;
              const isPortrait = orientation === "portrait";
              const isSquare = orientation === "square";
              const isDarkPoster =
                ev.slug === "the-intense-speaking-battle" ||
                ev.slug === "leadership-talks-bain";
              return (
              <article
                key={ev.slug}
                className="card-interactive flex h-full flex-col rounded-lg border border-[#E2DDD3] bg-white p-6 hover:border-[#1A3C34]"
              >
                {/* Uniform media frame height keeps row headings & cards aligned */}
                <div
                  className={
                    isDarkPoster
                      ? "mb-5 flex h-[280px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-[#122B25] bg-[#0D1014] p-2"
                      : "mb-5 flex h-[280px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-[#E2DDD3] bg-[#F8F6F1] p-2"
                  }
                >
                  <div
                    className={
                      isPortrait
                        ? "h-full w-auto max-w-full"
                        : isSquare
                          ? "h-full max-w-[260px]"
                          : "h-full w-full"
                    }
                  >
                    <OfficialMediaSlot
                      kind="photo"
                      fit="contain"
                      adaptOrientation={false}
                      tone={isDarkPoster ? "dark" : "light"}
                      src={OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug)}
                      fallbackSrc={
                        ev.slug === "university-immersion-new-delhi"
                          ? OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto
                          : undefined
                      }
                      fallbackVisual={
                        ev.slug === "university-immersion-new-delhi" ? (
                          <EditorialVisual variant="immersion" compact />
                        ) : ev.slug === "mock-press-and-jam" ? (
                          <EditorialVisual variant="mock-press-jam" />
                        ) : ev.slug === "consulting-pitch-extempore" ? (
                          <EditorialVisual variant="consulting-pitch" />
                        ) : undefined
                      }
                      alt={
                        ev.slug === "leadership-talks-bain"
                          ? "Official event poster for Leadership Talk: Breaking Myths, Building Leaders, featuring the VP of Bain & Company"
                          : ev.title
                      }
                      label={ev.category}
                      caption={ev.status}
                      className={
                        isDarkPoster
                          ? "h-full w-full border-0 bg-transparent"
                          : "h-full w-full border-0 bg-transparent"
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="navy">{ev.category}</Badge>
                  <Badge variant="teal">{ev.status}</Badge>
                </div>

                <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                  {ev.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#525B56]">
                  {ev.summary}
                </p>

                <Link
                  href={`/events/${ev.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A3C34] hover:underline"
                >
                  View event showcase
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Past Events & Programme Highlights — Visually distinct Warm Linen band */}
      <section
        id="past-events"
        className="scroll-mt-20 border-t border-[#E2DDD3] bg-[#F8F6F1] py-16 sm:py-20"
      >
        <Container>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
              <span
                className="inline-block h-[2px] w-5 bg-[#C98A2E]"
                aria-hidden="true"
              />
              Historical Archive
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-semibold leading-tight text-[#1A3C34] sm:text-4xl">
              Past Events &amp; Programme Highlights
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525B56] sm:text-base">
              Verified sessions, competitions, and open career formats preserved
              from official InteractUp event posters. Listed as historical
              reference for colleges, partners, and students — not as active
              registrations.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PAST_EVENTS_ARCHIVE.map((ev) => {
              const mediaPath =
                ev.photoPath ?? OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug);
              const orientation =
                resolveOfficialImageEntry(mediaPath)?.meta?.orientation;
              const isPortrait = orientation === "portrait";
              const isSquare = orientation === "square";
              return (
                <article
                  key={ev.slug}
                  className="card-interactive flex h-full flex-col rounded-lg border border-[#E2DDD3] bg-white p-6 hover:border-[#C98A2E]"
                >
                  <div className="mb-5 flex h-[280px] w-full items-center justify-center overflow-hidden rounded-[4px] border border-[#E2DDD3] bg-[#F8F6F1] p-2">
                    <div
                      className={
                        isPortrait
                          ? "h-full w-auto max-w-full"
                          : isSquare
                            ? "h-full max-w-[260px]"
                            : "h-full w-full"
                      }
                    >
                      <OfficialMediaSlot
                        kind="photo"
                        fit="contain"
                        adaptOrientation={false}
                        tone="light"
                        src={mediaPath}
                        alt={`Official event poster for ${ev.title}`}
                        label={ev.category}
                        caption={ev.status}
                        className="h-full w-full border-0 bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="navy">{ev.category}</Badge>
                    <Badge variant="amber">{ev.status}</Badge>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#1A3C34]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#525B56]">
                    {ev.summary}
                  </p>

                  <Link
                    href={`/events/${ev.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A3C34] underline decoration-[#C98A2E] decoration-2 underline-offset-4 hover:text-[#8C5C14]"
                  >
                    View archive entry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Official Video Showcase & Intake Readiness */}
      <section className="border-t border-[#E2DDD3] bg-white py-14 sm:py-16">
        <Container>
          <div className="rounded-lg border border-[#E2DDD3] bg-[#F8F6F1] p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
              Video Archive Status
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1A3C34]">
              Official Initiative &amp; Event Video Slots
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#525B56]">
              Event detail pages and the University Immersion page support
              native MP4/WebM playback with poster frames. Zero official video
              files are currently supplied; authentic recap clips and overview
              reels will appear automatically once approved footage is added.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {[
                {
                  slot: "Organisation Overview Reel",
                  target: "Homepage / About / Partners",
                },
                {
                  slot: "University Immersion Walkthrough",
                  target: "/immersion",
                },
                {
                  slot: "Speaking & Event Recap Clips",
                  target: "/events/[slug]",
                },
              ].map((v) => (
                <div
                  key={v.slot}
                  className="rounded border border-[#E2DDD3] bg-white p-4"
                >
                  <p className="text-xs font-semibold text-[#1A3C34]">
                    {v.slot}
                  </p>
                  <p className="mt-1 text-[11px] text-[#525B56]">
                    Target route: {v.target}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#8C5C14]">
                    Awaiting official MP4/WebM
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
