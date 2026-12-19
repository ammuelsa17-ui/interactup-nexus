import { AudiencePageTemplate } from "@/components/sections/AudiencePageTemplate";
import { INITIATIVES } from "@/data/initiatives";

export const metadata = {
  title: "For Professionals",
  description:
    "Connect with young professionals, sharpen personal branding, and deepen industry perspective.",
};

export default function ProfessionalsPage() {
  const proInitiatives = INITIATIVES.filter((i) =>
    i.audience.includes("professional")
  );

  return (
    <AudiencePageTemplate
      eyebrow="Professional Pathway"
      title="High-signal circles for ambitious early-career growth"
      description="Expand your perspective beyond your day job through peer networking, LinkedIn positioning, reading circles, and structured dialogue."
      primaryCta={{ label: "Take Nexus Navigator", href: "/#navigator" }}
      secondaryCta={{ label: "Browse All Programs", href: "/programs" }}
      outcomes={[
        {
          title: "Credible digital presence",
          description:
            "Structure your real work into clear positioning with LinkedIn Personal Branding clinics.",
        },
        {
          title: "Cross-industry perspective",
          description:
            "Exchange insights and career lessons inside InteractUp Professionals and Mind Nutrients.",
        },
        {
          title: "Executive communication",
          description:
            "Sharpen concise articulation with weekend fluency habits and speaking showcases.",
        },
      ]}
      initiatives={proInitiatives}
    />
  );
}
