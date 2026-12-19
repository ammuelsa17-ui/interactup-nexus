import { AudiencePathway } from "@/types";

export const AUDIENCE_PATHWAYS: AudiencePathway[] = [
  {
    id: "student",
    title: "Students",
    subtitle: "Build confidence, skills, and real experience",
    description:
      "Find speaking circles, weekend fluency cohorts, live projects, competitions, and supportive peer communities that prepare you beyond classrooms.",
    href: "/students",
    ctaLabel: "Explore student path",
    highlights: [
      "Public speaking & fluency practice",
      "Hands-on live projects & audits",
      "Career positioning & peer mentorship",
    ],
    featuredSlugs: [
      "core-student-community",
      "fluency-weekend-sessions",
      "inspiretalk",
      "live-projects",
    ],
  },
  {
    id: "professional",
    title: "Professionals",
    subtitle: "Sharpen voice, network, and career trajectory",
    description:
      "Connect with ambitious peers across industries, deepen critical thinking, strengthen LinkedIn presence, and exchange workplace insights.",
    href: "/professionals",
    ctaLabel: "Explore professional path",
    highlights: [
      "Cross-industry peer networking",
      "Personal branding & articulation",
      "Mind Nutrients idea exchanges",
    ],
    featuredSlugs: [
      "interactup-professionals",
      "linkedin-personal-branding",
      "mind-nutrients",
      "connect-circle",
    ],
  },
  {
    id: "founder",
    title: "Founders",
    subtitle: "Validate ideas with builders who execute",
    description:
      "Turn concepts into structured blueprints, refine pitches with peer feedback, and connect with execution-focused collaborators across the ecosystem.",
    href: "/founders",
    ctaLabel: "Explore founder path",
    highlights: [
      "Blueprint Syndicate strategy sprints",
      "Pitch refinement & feedback",
      "Builder and collaborator network",
    ],
    featuredSlugs: [
      "start-up-group",
      "blueprint-syndicate",
      "linkedin-personal-branding",
      "interactup-international",
    ],
  },
  {
    id: "college",
    title: "Colleges & Partners",
    subtitle: "Campus chapters, competitions & field execution",
    description:
      "Institutions collaborate on chapters and student readiness; brands partner on mystery audits, asset audits, stock audits, and youth research.",
    href: "/colleges",
    ctaLabel: "Explore partnerships",
    highlights: [
      "Campus chapters & debate showcases",
      "Mystery, asset & stock audit execution",
      "Youth insights & brand activations",
    ],
    featuredSlugs: [
      "live-projects",
      "inspiretalk",
      "core-student-community",
      "interactup-social",
    ],
  },
];
