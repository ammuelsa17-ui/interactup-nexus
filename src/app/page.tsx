import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import { EditorialVisual } from "@/components/ui/EditorialVisual";
import { Reveal } from "@/components/ui/Reveal";
import { Hero } from "@/components/sections/Hero";
import { FlagshipSpreads } from "@/components/sections/FlagshipSpreads";
import { PillarSpotlight } from "@/components/sections/PillarSpotlight";
import { EcosystemImpactViz } from "@/components/sections/EcosystemImpactViz";
import { PartnershipExperience } from "@/components/sections/PartnershipExperience";
import { NavigatorQuiz } from "@/components/navigator/NavigatorQuiz";
import { FAQ } from "@/components/sections/FAQ";
import {
  EVENTS_MEDIA_ITEMS,
  IMMERSION_ARENAS,
  IMMERSION_STAGES,
} from "@/data/institutional";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { OFFICIAL_MEDIA_PATHS, resolveOfficialImageEntry } from "@/lib/media";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({ path: "/" });

export default function HomePage() {
  const featuredEvent = EVENTS_MEDIA_ITEMS[0];
  const sideEvents = [
    EVENTS_MEDIA_ITEMS.find((e) => e.slug === "leadership-talks-bain")!,
    EVENTS_MEDIA_ITEMS.find((e) => e.slug === "leadership-talks-series")!,
  ];
  const bottomEvents = [
    EVENTS_MEDIA_ITEMS.find((e) => e.slug === "mock-press-and-jam")!,
    EVENTS_MEDIA_ITEMS.find((e) => e.slug === "university-immersion-new-delhi")!,
  ];
  const featuredOrientation = resolveOfficialImageEntry(
    OFFICIAL_MEDIA_PATHS.events.photoBySlug(featuredEvent.slug)
  )?.meta?.orientation;
  const featuredIsPoster =
    featuredOrientation === "portrait" || featuredOrientation === "square";

  return (
    <>
      {/* 01 — Concept A Asymmetric Layered Editorial Hero (Warm Linen) */}
      <Hero />

      {/* 02 — About InteractUp: Giant Pull-Numeral & Ochre-Ruled Quote (White) */}
      <section className="border-b border-[#E2DDD3] bg-white py-14 sm:py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              <div
                className="font-serif text-6xl font-normal leading-[0.85] tracking-[-0.04em] text-[#C9C3B6] sm:text-[82px] lg:col-span-2"
                aria-hidden="true"
              >
                01
              </div>

              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
                  <span
                    className="inline-block h-[2px] w-5 bg-[#C98A2E]"
                    aria-hidden="true"
                  />
                  About InteractUp
                </p>
                <blockquote className="mt-4 border-l-[3px] border-[#C98A2E] pl-5 font-serif text-xl font-normal leading-[1.35] text-[#1A3C34] sm:text-2xl">
                  &ldquo;Students grow strongest when communication,
                  accountability, and real-world execution happen
                  together.&rdquo;
                </blockquote>
              </div>

              <div className="space-y-4 text-[15px] leading-relaxed text-[#525B56] lg:col-span-5">
                <p>
                  InteractUp complements classroom academics with structured
                  debate forums, business challenges, peer circles, and live
                  industry assignments — giving students observable confidence
                  beyond grades.
                </p>
                <p>
                  Every published figure is transparently attributed as
                  organization-reported, and membership totals remain withheld
                  until one canonical definition is published.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button href="/about" variant="secondary" size="md">
                    Mission &amp; Values
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="/leadership" variant="secondary" size="md">
                    Governance &amp; Leadership
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 03 — Flagship Initiative Spreads (Warm Linen) */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-14 sm:py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <SectionHeading
                eyebrow="02 — Flagship Initiatives"
                title="Four distinct editorial stories, backed by all 13 initiatives."
                description="Instead of repeating 13 identical cards, flagship tracks get tailored magazine spreads — while the interactive pillar spotlight and complete 13-initiative index sit right below."
              />
            </div>
          </Reveal>

          <div className="mt-10">
            <FlagshipSpreads />
          </div>
        </Container>
      </section>

      {/* 04 — Interactive Pillar Spotlight & Complete 13-Initiative Index (White) */}
      <section
        id="initiatives"
        className="scroll-mt-20 border-b border-[#E2DDD3] bg-white py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="03 — Interactive Spotlight & Index"
                title="Explore all four pillars and 13 specialized initiatives."
                description="Switch between strategic pillars without card fatigue, or jump straight to any initiative overview."
              />
              <Button
                href="/programs"
                variant="secondary"
                size="md"
                className="shrink-0"
              >
                Filter Full Directory
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          <div className="mt-10">
            <PillarSpotlight />
          </div>
        </Container>
      </section>

      {/* 05 — University Immersion Programme (SINGLE Dark Forest Green Band) */}
      <section className="relative overflow-hidden border-b border-[#122B25] bg-[#1A3C34] bg-editorial-dark py-16 text-white sm:py-20">
        {/* Subtle decorative concentric ring watermark */}
        <svg
          className="pointer-events-none absolute -bottom-28 -left-24 h-[420px] w-[420px] opacity-[0.08]"
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="150"
            cy="150"
            r="118"
            stroke="#D8B26E"
            strokeWidth="1.2"
            strokeDasharray="12 8"
          />
          <circle cx="150" cy="150" r="82" stroke="#FFFFFF" strokeWidth="1" />
        </svg>

        <Container className="relative z-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                tone="dark"
                eyebrow="04 — Flagship Institutional Offering"
                title="University Immersion Programme (New Delhi Edition)"
                description="A customizable 2–7 day experiential learning cycle documented at interactup.in/immersion.html for Deans, IQAC, and Placement Cells."
              />
              <div className="flex shrink-0 flex-wrap gap-3">
                <Button
                  href="/immersion"
                  size="md"
                  className="border-white bg-white text-[#1A3C34] hover:bg-[#F8F6F1]"
                >
                  Explore Immersion
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  href={OFFICIAL_LINKS.immersion}
                  external
                  variant="outlineLight"
                  size="md"
                >
                  Official Page
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Concept A: Connected 4-node horizontal pedagogy diagram */}
            <div className="relative mt-11">
              <div
                className="hidden h-[1px] bg-[#D8B26E]/45 lg:absolute lg:left-[6%] lg:right-[6%] lg:top-[22px] lg:block"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                {IMMERSION_STAGES.map((stage) => (
                  <div key={stage.step} className="relative z-10">
                    <span className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-[#D8B26E] bg-[#122B25] font-serif text-sm font-bold text-[#D8B26E]">
                      {stage.step}
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D9E2DC]">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Concept B: Performance Arena Tiles */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {IMMERSION_ARENAS.map((arena, idx) => (
                <div
                  key={arena.title}
                  className="rounded-md border border-white/15 bg-[#122B25] p-5"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D8B26E]">
                    {idx === 3 ? "Simulation Mechanic" : `Arena 0${idx + 1}`}
                  </span>
                  <h4 className="mt-2 font-serif text-base font-semibold text-white">
                    {arena.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#D9E2DC]">
                    {arena.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 06 — Interactive SVG Ecosystem Wheel & Impact Footprint Bars (Warm Linen) */}
      <section
        id="ecosystem"
        className="scroll-mt-20 border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <Reveal>
            <EcosystemImpactViz />
          </Reveal>
        </Container>
      </section>

      {/* 07 — Partnership Experience: Toggle Board, 7-Step Timeline & 6-Row Corporate Ledger (White) */}
      <section
        id="partnerships"
        className="scroll-mt-20 border-b border-[#E2DDD3] bg-white py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="06 — Partnership Frameworks"
              title="Tailored collaboration for colleges and corporate brands."
              description="Structured campus chapters that complement existing clubs and academic calendars, alongside coordinated youth-led corporate execution tracks."
            />
            <div className="mt-8">
              <PartnershipExperience />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 08 — Events & Media Magazine Gallery (Warm Linen) */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-14 sm:py-16 lg:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="07 — Events & Media"
                title="Competitions, leadership talks & showcases."
                description="Recurring speaking formats, leadership sessions, and flagship showcases across the InteractUp ecosystem."
              />
              <Button
                href="/events"
                variant="secondary"
                size="md"
                className="shrink-0"
              >
                Open Media Centre
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Concept A Orientation-Aware Editorial Events Gallery */}
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <Link
                href={`/events/${featuredEvent.slug}`}
                className={
                  featuredIsPoster
                    ? "card-interactive group grid grid-cols-1 items-center gap-6 rounded-md border border-[#E2DDD3] bg-white p-5 hover:border-[#C98A2E] sm:grid-cols-[240px_1fr] lg:col-span-7"
                    : "card-interactive group flex flex-col rounded-md border border-[#E2DDD3] bg-white p-5 hover:border-[#C98A2E] lg:col-span-7"
                }
              >
                <div
                  className={
                    featuredIsPoster ? "mx-auto w-full max-w-[240px]" : "w-full"
                  }
                >
                  <OfficialMediaSlot
                    kind="photo"
                    aspect="16/9"
                    fit="auto"
                    tone="dark"
                    src={OFFICIAL_MEDIA_PATHS.events.photoBySlug(featuredEvent.slug)}
                    alt={featuredEvent.title}
                    label={featuredEvent.title}
                    caption={featuredEvent.summary}
                    className="bg-[#0B0908] shadow-sm"
                  />
                </div>
                <div className={featuredIsPoster ? "min-w-0" : "mt-4"}>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="light">{featuredEvent.category}</Badge>
                    <Badge variant="teal">{featuredEvent.status}</Badge>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1A3C34] group-hover:text-[#8C5C14]">
                    {featuredEvent.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525B56]">
                    {featuredEvent.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1A3C34] underline decoration-[#C98A2E] underline-offset-4 group-hover:text-[#8C5C14]">
                    Open Event Recap →
                  </span>
                </div>
              </Link>

              <div className="flex flex-col gap-5 lg:col-span-5">
                {sideEvents.map((ev) => {
                  const evOrientation = resolveOfficialImageEntry(
                    OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug)
                  )?.meta?.orientation;
                  const evIsPoster =
                    evOrientation === "portrait" || evOrientation === "square";
                  return (
                    <Link
                      key={ev.slug}
                      href={`/events/${ev.slug}`}
                      className={
                        evIsPoster
                          ? "card-interactive group grid flex-1 grid-cols-[100px_1fr] items-center gap-4 rounded-md border border-[#E2DDD3] bg-white p-4 hover:border-[#C98A2E] sm:grid-cols-[120px_1fr]"
                          : "card-interactive group flex flex-1 flex-col justify-between rounded-md border border-[#E2DDD3] bg-white p-4 hover:border-[#C98A2E]"
                      }
                    >
                      <OfficialMediaSlot
                        kind="photo"
                        aspect="16/9"
                        fit="auto"
                        tone={
                          ev.slug === "leadership-talks-bain" ? "dark" : "light"
                        }
                        src={OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug)}
                        alt={
                          ev.slug === "leadership-talks-bain"
                            ? "Official event poster for Leadership Talk: Breaking Myths, Building Leaders, featuring the VP of Bain & Company"
                            : ev.title
                        }
                        label={ev.title}
                        caption={ev.summary}
                        className={
                          ev.slug === "leadership-talks-bain"
                            ? "bg-[#0D1014]"
                            : "bg-[#F2EEE6]"
                        }
                      />
                      <div className={evIsPoster ? "min-w-0" : "mt-3"}>
                        <span className="inline-block rounded border border-[#E2DDD3] bg-[#F8F6F1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#1A3C34]">
                          {ev.category}
                        </span>
                        <h3 className="mt-2 font-serif text-base font-semibold leading-snug text-[#1A3C34] group-hover:text-[#8C5C14]">
                          {ev.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#666F69]">
                          {ev.status} →
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {bottomEvents.map((ev) => {
                const evOrientation = resolveOfficialImageEntry(
                  OFFICIAL_MEDIA_PATHS.events.photoBySlug(ev.slug),
                  ev.slug === "university-immersion-new-delhi"
                    ? OFFICIAL_MEDIA_PATHS.immersion.cohortPhoto
                    : undefined
                )?.meta?.orientation;
                const evIsPoster =
                  evOrientation === "portrait" || evOrientation === "square";
                return (
                  <Link
                    key={ev.slug}
                    href={`/events/${ev.slug}`}
                    className={
                      evIsPoster
                        ? "card-interactive group grid grid-cols-[96px_1fr] items-center gap-4 rounded-md border border-[#E2DDD3] bg-white p-4 hover:border-[#C98A2E] sm:grid-cols-[110px_1fr]"
                        : "card-interactive group grid grid-cols-1 items-center gap-4 rounded-md border border-[#E2DDD3] bg-white p-4 hover:border-[#C98A2E] sm:grid-cols-[164px_1fr]"
                    }
                  >
                    <OfficialMediaSlot
                      kind="photo"
                      aspect="16/9"
                      fit="auto"
                      compact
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
                          <EditorialVisual variant="mock-press-jam" compact />
                        ) : undefined
                      }
                      alt={ev.title}
                      label={ev.title}
                    />
                    <div className="min-w-0">
                      <span className="inline-block rounded border border-[#E2DDD3] bg-[#F8F6F1] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1A3C34]">
                        {ev.category}
                      </span>
                      <h3 className="mt-2 font-serif text-base font-semibold leading-snug text-[#1A3C34] group-hover:text-[#8C5C14]">
                        {ev.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#666F69]">
                        {ev.status} →
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 09 — Preserved Nexus Navigator & FAQ (White, hairline-divided) */}
      <section
        id="navigator"
        className="scroll-mt-24 border-b border-[#E2DDD3] bg-white py-14 sm:py-16"
      >
        <Container>
          <NavigatorQuiz />
        </Container>
      </section>

      <FAQ />

      {/* 10 — Final Call to Action (Warm Linen — clear visual separation before Deep Forest Footer) */}
      <section className="border-t border-[#E2DDD3] bg-[#F8F6F1] py-14 text-[#1C1E1C] sm:py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
                <span
                  className="inline-block h-[2px] w-5 bg-[#C98A2E]"
                  aria-hidden="true"
                />
                Ready to Participate or Partner?
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#1A3C34]">
                Join the community or start a campus collaboration.
              </h2>
              <p className="mt-2 text-sm text-[#525B56]">
                Enter the official public WhatsApp community, browse
                opportunities, or prepare a structured partnership brief.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                external
                variant="primary"
                size="lg"
              >
                Join Official Community
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button
                href="/explore"
                variant="secondary"
                size="lg"
                className="border-[#1A3C34] bg-white text-[#1A3C34] hover:bg-[#EAF0EC]"
              >
                Explore Opportunities
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
