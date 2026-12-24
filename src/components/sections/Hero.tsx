import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OfficialMediaSlot } from "@/components/ui/OfficialMediaSlot";
import { IMPACT_METRICS } from "@/data/impact";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { OFFICIAL_MEDIA_PATHS } from "@/lib/media";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2DDD3] bg-[#F8F6F1] bg-editorial-light text-[#1C1E1C]">
      {/* Subtle abstract speech-arc + gear-ring backdrop motif (NOT recreating the logo) */}
      <svg
        className="pointer-events-none absolute -right-28 -top-20 h-[520px] w-[520px] opacity-[0.07]"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="166"
          stroke="#1A3C34"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle cx="200" cy="200" r="128" stroke="#C98A2E" strokeWidth="1.2" />
        <path
          d="M90 250 C90 155, 210 110, 290 165 C315 182, 325 220, 305 245 L322 282 L272 268 C215 300, 90 295, 90 250Z"
          stroke="#1A3C34"
          strokeWidth="1"
        />
      </svg>

      <Container className="relative z-10 py-12 sm:py-16 lg:py-[72px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Broadsheet Opening */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C5C14]">
              <span
                className="inline-block h-[2px] w-6 bg-[#C98A2E]"
                aria-hidden="true"
              />
              Youth Development &amp; Institutional Collaboration
            </p>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.025em] text-[#1A3C34] sm:text-5xl lg:text-[58px]">
              Building Confident{" "}
              <em className="font-normal italic text-[#1A3C34]">
                Communicators.
              </em>
              <br />
              Developing Future Leaders.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#525B56] sm:text-[17px]">
              InteractUp equips students with practical speaking, leadership,
              career, and applied project experience while helping colleges and
              corporate partners build structured, high-trust youth programmes
              beyond the classroom.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href="/programs"
                variant="primary"
                size="lg"
                className="w-full justify-center sm:w-auto"
              >
                Explore Initiatives
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="/colleges#chapter-enquiry"
                variant="secondary"
                size="lg"
                className="w-full justify-center sm:w-auto"
              >
                Start a Campus Chapter
              </Button>
              <Button
                href="/partners#corporate-enquiry"
                variant="secondary"
                size="lg"
                className="w-full justify-center sm:w-auto"
              >
                Partner With Us
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2DDD3] pt-5 text-xs text-[#525B56]">
              <a
                href={OFFICIAL_LINKS.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1A3C34] underline decoration-[#C98A2E] decoration-2 underline-offset-4 hover:text-[#8C5C14]"
              >
                Join Official Community
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/experience-lab"
                className="inline-flex items-center gap-1 font-medium text-[#525B56] hover:text-[#1A3C34] hover:underline"
              >
                Open Experience Lab
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/launchpad"
                className="inline-flex items-center gap-1 font-medium text-[#525B56] hover:text-[#1A3C34] hover:underline"
              >
                Startup &amp; Learning Hub
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={OFFICIAL_LINKS.speakerBooth}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#525B56] hover:text-[#1A3C34] hover:underline"
              >
                30-sec Speaker Booth
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Asymmetric Layered Editorial Collage (Orientation-Aware) */}
          <div className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-none lg:pl-8 lg:pt-4">
            {/* Offset thin Ochre architectural back-plate */}
            <div
              className="pointer-events-none absolute right-2 top-0 hidden h-[68%] w-[68%] rounded-[3px] border border-[#C98A2E]/45 lg:block"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto w-full lg:ml-auto lg:mr-0 lg:max-w-[370px]">
              <div className="rounded-[4px] shadow-[0_22px_48px_-28px_rgba(26,60,52,0.34)]">
                <OfficialMediaSlot
                  kind="photo"
                  aspect="4/5"
                  fit="auto"
                  tone="light"
                  src={OFFICIAL_MEDIA_PATHS.hero.main}
                  alt="The Orator's Arena: Battle of Minds by InteractUp"
                  label="Featured Campus / Speaking Moment"
                  caption="Debates, speaking battles, and student-led forums across InteractUp."
                  className="rounded-[4px] bg-white"
                />
              </div>

              {/* Crisp White Flagship Spotlight Card tucked cleanly beneath poster (zero text overlap) */}
              <Link
                href="/immersion"
                className="card-interactive mt-3 block border border-[#E2DDD3] border-t-[3px] border-t-[#C98A2E] bg-white px-4 py-3.5 shadow-[0_14px_28px_-20px_rgba(26,60,52,0.24)]"
              >
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#8C5C14]">
                  Flagship Spotlight
                </span>
                <strong className="mt-1 block font-serif text-[15px] leading-snug text-[#1A3C34]">
                  University Immersion Programme — New Delhi
                </strong>
                <span className="mt-1 block text-[11px] text-[#666F69]">
                  Applied simulations, facilitated debriefs &amp; faculty insights →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Masthead-ruled 4-column organization-reported KPI ticker */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#C9C3B6] pt-7 lg:grid-cols-4 lg:gap-0">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={
                idx === 0
                  ? "min-w-0"
                  : idx === 2
                    ? "min-w-0 lg:border-l lg:border-[#E2DDD3] lg:pl-6"
                    : "min-w-0 border-l border-[#E2DDD3] pl-5 lg:pl-6"
              }
            >
              <p className="font-serif text-3xl font-bold leading-none tracking-tight text-[#1A3C34] sm:text-[38px]">
                {metric.value.toLocaleString("en-IN")}
                <span className="text-[#C98A2E]">{metric.suffix}</span>
              </p>
              <p className="mt-2 text-xs font-semibold text-[#1A3C34] sm:text-[13px]">
                {metric.label}
              </p>
              <p className="mt-0.5 text-[11px] text-[#666F69]">{metric.note}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
