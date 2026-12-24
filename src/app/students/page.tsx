import { AudiencePageTemplate } from "@/components/sections/AudiencePageTemplate";
import { INITIATIVES } from "@/data/initiatives";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "For Students",
  description:
    "Discover speaking circles, fluency sessions, live projects, and supportive peer communities for students.",
  path: "/students",
});

export default function StudentsPage() {
  const studentInitiatives = INITIATIVES.filter((i) =>
    i.audience.includes("student")
  );

  return (
    <AudiencePageTemplate
      eyebrow="Student Pathway"
      title="Build confidence, skills, and proof beyond the classroom"
      description="Step into public-speaking showcases, weekend fluency sessions, live projects, and collaborative communities designed for college students."
      primaryCta={{ label: "Explore Student Opportunities", href: "/explore" }}
      secondaryCta={{
        label: "Try 30-sec Speaker Booth",
        href: OFFICIAL_LINKS.speakerBooth,
        external: true,
      }}
      outcomes={[
        {
          title: "Articulation & confidence",
          description:
            "Practice impromptu speaking, debates, and storytelling through InspireTalk, Fluency Sessions, and Theatre Group.",
        },
        {
          title: "Portfolio-ready execution",
          description:
            "Join Live Projects spanning field audits and research to gain structured real-world experience.",
        },
        {
          title: "Stronger peer network",
          description:
            "Connect across campuses through Core Student Community, Connect Circle, and InteractUp Social.",
        },
      ]}
      initiatives={studentInitiatives}
    />
  );
}
