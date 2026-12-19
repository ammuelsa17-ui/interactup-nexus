import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mic, Users, Building2, Rocket } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { OFFICIAL_LINKS } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#101828] bg-grid-dark bg-grain text-white">
      {/* Subtle radial glow accents */}
      <div
        aria-hidden="true"
        className="glow-lime pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="glow-violet pointer-events-none absolute -bottom-24 right-0 h-[460px] w-[460px] rounded-full"
      />

      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-7">
            <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
              13+ Specialized Ecosystems • Youth Leadership Platform
            </Badge>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[62px]">
              Your potential deserves a{" "}
              <span className="text-[#C8F36B]">bigger platform.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Discover opportunities. Build meaningful connections. Develop
              skills. Create impact across students, young professionals,
              founders, colleges, and corporate partners.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/explore" variant="primary" size="lg">
                Explore Opportunities
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={OFFICIAL_LINKS.whatsappCommunity}
                external
                variant="outlineLight"
                size="lg"
              >
                Join Official Community
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <Link
                href="/experience-lab"
                className="inline-flex items-center gap-1 font-medium text-white underline-offset-4 hover:text-[#C8F36B] hover:underline"
              >
                Open Experience Lab
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/launchpad"
                className="inline-flex items-center gap-1 font-medium text-white underline-offset-4 hover:text-[#C8F36B] hover:underline"
              >
                Startup &amp; Learning Hub
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={OFFICIAL_LINKS.speakerBooth}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#C8F36B] hover:underline"
              >
                Try 30-sec Speaker Booth
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span>• Organization-reported: 6,000+ members • 45+ campuses</span>
            </div>
          </div>

          {/* Right column: Restrained editorial ecosystem orbital graphic */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto flex aspect-square max-w-[420px] items-center justify-center rounded-[28px] border border-white/15 bg-[#0B1220]/90 p-6">
              {/* Outer subtle orbital ring */}
              <div
                aria-hidden="true"
                className="orbit-ring absolute inset-7 rounded-full border border-dashed border-white/15"
              />
              {/* Inner subtle orbital ring */}
              <div
                aria-hidden="true"
                className="orbit-ring-reverse absolute inset-16 rounded-full border border-[#7167E8]/35"
              />

              {/* Center core */}
              <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#C8F36B]/50 bg-[#101828] text-center shadow-lg">
                <span className="text-2xl font-bold text-[#C8F36B]">13+</span>
                <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-300">
                  Ecosystems
                </span>
              </div>

              {/* Four clean anchored nodes */}
              <Link
                href="/students"
                className="card-interactive absolute left-4 top-6 flex items-center gap-2 rounded-xl border border-white/15 bg-[#101828] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#C8F36B]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C8F36B]/15 text-[#C8F36B]">
                  <Users className="h-4 w-4" />
                </span>
                Students
              </Link>

              <Link
                href="/programs/inspiretalk"
                className="card-interactive absolute right-4 top-12 flex items-center gap-2 rounded-xl border border-white/15 bg-[#101828] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#C8F36B]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#7167E8]/20 text-[#A59FF7]">
                  <Mic className="h-4 w-4" />
                </span>
                InspireTalk
              </Link>

              <Link
                href="/founders"
                className="card-interactive absolute bottom-12 left-4 flex items-center gap-2 rounded-xl border border-white/15 bg-[#101828] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#C8F36B]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#7167E8]/20 text-[#A59FF7]">
                  <Rocket className="h-4 w-4" />
                </span>
                Founders
              </Link>

              <Link
                href="/partners"
                className="card-interactive absolute bottom-5 right-4 flex items-center gap-2 rounded-xl border border-white/15 bg-[#101828] px-3.5 py-2.5 text-xs font-semibold text-white hover:border-[#C8F36B]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C8F36B]/15 text-[#C8F36B]">
                  <Building2 className="h-4 w-4" />
                </span>
                Partners
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
