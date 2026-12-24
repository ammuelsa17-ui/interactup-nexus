import { AudiencePageTemplate } from "@/components/sections/AudiencePageTemplate";
import { INITIATIVES } from "@/data/initiatives";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "For Founders & Builders",
  description:
    "Find builders, refine startup blueprints, practice pitching, and collaborate inside InteractUp's entrepreneurship ecosystem.",
  path: "/founders",
});

export default function FoundersPage() {
  const founderInitiatives = INITIATIVES.filter((i) =>
    i.audience.includes("founder")
  );

  return (
    <AudiencePageTemplate
      eyebrow="Founder & Builder Pathway"
      title="Turn raw ideas into structured blueprints with fellow builders"
      description="Connect with operators and aspiring founders through Start-Up Group and Blueprint Syndicate to test assumptions, refine pitches, and execute consistently."
      primaryCta={{ label: "Start a Founder Enquiry", href: "/contact" }}
      secondaryCta={{ label: "Explore Opportunities", href: "/explore" }}
      outcomes={[
        {
          title: "Structured strategy sprints",
          description:
            "Break complex venture problems into actionable plans through Blueprint Syndicate.",
        },
        {
          title: "Pitch clarity & critique",
          description:
            "Test your story with candid peer feedback and real speaking challenge reps.",
        },
        {
          title: "Builder community",
          description:
            "Meet collaborators across campuses and professional tracks who care about execution.",
        },
      ]}
      initiatives={founderInitiatives}
    />
  );
}
