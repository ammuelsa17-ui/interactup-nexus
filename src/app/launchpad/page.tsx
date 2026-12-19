import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  Lock,
  Rocket,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OFFICIAL_LINKS } from "@/lib/constants";

export const metadata = {
  title: "Startup & Learning Hub",
  description:
    "Explore InteractUp's Startup Launchpad pitch form, Mind Nutrients learning cohort application, and co-founder collaboration tracks.",
};

export default function LaunchpadPage() {
  return (
    <>
      <section className="bg-[#101828] bg-grid-dark bg-grain py-16 text-white sm:py-20">
        <Container>
          <Badge variant="dark" className="border-white/15 bg-white/5 text-[#C8F36B]">
            Startup &amp; Learning Hub
          </Badge>
          <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Build ventures, sharpen thinking, and pitch with clarity
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Access published applications for Startup Launchpad pitching and the
            Mind Nutrients cohort — with clear distinctions between open
            application forms and invite-only tracks.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Button
              href={OFFICIAL_LINKS.startupPitchForm}
              external
              variant="primary"
              size="lg"
            >
              Open Pitch Form
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button
              href={OFFICIAL_LINKS.mindNutrientsForm}
              external
              variant="outlineLight"
              size="lg"
            >
              Apply for Invitation
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      {/* Open Applications */}
      <section className="py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Open Published Forms"
            title="Apply directly through official InteractUp links"
            description="These two published Google Forms connect directly to InteractUp's Startup Launchpad and Mind Nutrients tracks."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Startup Launchpad */}
            <article className="flex h-full flex-col rounded-[24px] border border-[#E4E7EC] bg-white p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8F36B]/30 text-[#101828]">
                  <Rocket className="h-6 w-6" />
                </span>
                <Badge variant="lime">Open Application</Badge>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#101828]">
                Startup Launchpad &amp; Pitch Track
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#667085]">
                Designed for aspiring founders and student builders ready to
                present an early concept, gather candid peer feedback, and test
                readiness with InteractUp&apos;s entrepreneurship ecosystem.
              </p>

              <div className="mt-5 rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] p-4 text-xs leading-relaxed text-[#101828]">
                <p>
                  <strong>Audience &amp; Eligibility:</strong> Aspiring
                  founders, early-stage builders, and student teams with a
                  concept or venture idea to pitch.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={OFFICIAL_LINKS.startupPitchForm}
                  external
                  variant="primary"
                  size="md"
                >
                  Open Published Pitch Form
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href="/programs/start-up-group" variant="secondary" size="md">
                  View Start-Up Group
                </Button>
              </div>
            </article>

            {/* Mind Nutrients */}
            <article className="flex h-full flex-col rounded-[24px] border border-[#E4E7EC] bg-white p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7167E8]/15 text-[#7167E8]">
                  <Brain className="h-6 w-6" />
                </span>
                <Badge variant="dark" className="border-[#C8F36B]/40 text-[#C8F36B]">
                  Invite-only · Apply for Invitation
                </Badge>
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#101828]">
                Mind Nutrients Learning Cohort
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#667085]">
                A small-group upskilling cohort where participants study complex
                modern topics — such as AI workflows, policy, valuation, and
                technology systems — and teach them back under strict timers to
                build rapid thought structuring.
              </p>

              <div className="mt-5 rounded-xl border border-[#E4E7EC] bg-[#F6F7F2] p-4 text-xs leading-relaxed text-[#101828]">
                <p>
                  <strong>Audience &amp; Eligibility:</strong> Students and
                  young professionals interested in structured small-group
                  research, synthesis, and timed teach-backs.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href={OFFICIAL_LINKS.mindNutrientsForm}
                  external
                  variant="dark"
                  size="md"
                >
                  Open Invite Allocation Form
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href="/programs/mind-nutrients" variant="secondary" size="md">
                  Program Details
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </section>

      {/* Invite-Only vs Co-founder Opportunities */}
      <section className="border-t border-[#E4E7EC] bg-white py-14 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Access Clarity"
            title="Invite-only syndicates vs. open opportunities"
            description="Not every entrepreneurship circle accepts direct public sign-ups — here is how entry differs."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 bg-[#101828] p-7 text-white">
              <div className="flex items-center justify-between gap-2">
                <Lock className="h-5 w-5 text-[#C8F36B]" />
                <Badge variant="dark" className="border-[#C8F36B]/40 text-[#C8F36B]">
                  Invite-Only / Curated
                </Badge>
              </div>
              <h3 className="mt-4 text-xl font-semibold">
                Blueprint Syndicate
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                A collaborative partner initiative where selected members
                co-create business ideas and co-lead early-stage startup
                projects together. Entry is curated rather than open self-signup.
              </p>
              <div className="mt-6">
                <Button
                  href="/programs/blueprint-syndicate"
                  variant="outlineLight"
                  size="sm"
                >
                  Learn about Blueprint Syndicate
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="rounded-[22px] border border-[#E4E7EC] bg-[#F6F7F2] p-7">
              <div className="flex items-center justify-between gap-2">
                <Users className="h-5 w-5 text-[#7167E8]" />
                <Badge variant="violet">Open Community Track</Badge>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-[#101828]">
                Co-Founder Discovery &amp; Pitch Prep
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                Start inside the public WhatsApp community and Start-Up Group to
                meet fellow builders, trade candid feedback, and warm up your
                30-second pitch in the official Speaker Booth before submitting.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Button
                  href={OFFICIAL_LINKS.whatsappCommunity}
                  external
                  variant="primary"
                  size="sm"
                >
                  Join Official Community
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button
                  href={OFFICIAL_LINKS.speakerBooth}
                  external
                  variant="secondary"
                  size="sm"
                >
                  Practice in Speaker Booth
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
