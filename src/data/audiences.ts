import { AudiencePathway } from "@/types";

export const AUDIENCE_PATHWAYS: AudiencePathway[] = [
  {
    id: "student",
    title: "Students",
    subtitle: "Skills, projects, and competitions",
    description:
      "Join speaking circles, weekend fluency cohorts, live projects, national challenges, and campus chapters built for real growth beyond classrooms.",
    href: "/students",
    ctaLabel: "Explore student path",
    highlights: [
      "JAM, debates & speaking practice",
      "Hands-on live projects & audits",
      "Campus chapters & peer mentorship",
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
    subtitle: "Networking and career growth",
    description:
      "Connect with ambitious peers across industries, deepen critical thinking via Mind Nutrients, and strengthen your LinkedIn positioning.",
    href: "/professionals",
    ctaLabel: "Explore professional path",
    highlights: [
      "Cross-industry networking meetups",
      "Mentorship & career referrals",
      "Mind Nutrients timed teach-backs",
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
    subtitle: "Innovation, pitching, and building",
    description:
      "Co-create venture blueprints through Blueprint Syndicate, refine pitches with peer feedback, and meet collaborators who execute.",
    href: "/founders",
    ctaLabel: "Explore founder path",
    highlights: [
      "Blueprint Syndicate co-creation",
      "Start-Up Group founder check-ins",
      "Co-founder & builder discovery",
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
    title: "Colleges",
    subtitle: "Chapters and campus initiatives",
    description:
      "Partner on official campus chapters, InspireTalk debate showcases, customizable university immersions, and student readiness tracks.",
    href: "/colleges",
    ctaLabel: "Explore college portal",
    highlights: [
      "Official campus chapter onboarding",
      "Speaking showcases & competitions",
      "Student project & readiness pathways",
    ],
    featuredSlugs: [
      "core-student-community",
      "inspiretalk",
      "live-projects",
      "interactup-social",
    ],
  },
  {
    id: "company",
    title: "Corporate & Brand Partners",
    subtitle: "Research, field audits, and activations",
    description:
      "Collaborate with coordinated youth teams for mystery audits, fixed asset audits, stock audits, youth research, and campus activations.",
    href: "/partners",
    ctaLabel: "Explore partner portal",
    highlights: [
      "Mystery, asset & stock audits",
      "First-hand youth research insights",
      "Campus activations & collaborations",
    ],
    featuredSlugs: [
      "live-projects",
      "interactup-professionals",
      "interactup-social",
    ],
  },
];
