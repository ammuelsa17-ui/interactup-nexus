import { Initiative } from "@/types";
import { OFFICIAL_LINKS } from "@/lib/constants";

/**
 * All 13 core initiatives documented on InteractUp's official website.
 * Weekly hour commitments have been deliberately omitted because they
 * are not published on the official site.
 */
export const INITIATIVES: Initiative[] = [
  // A. Soft Skills & Leadership
  {
    id: "init-core-student",
    slug: "core-student-community",
    title: "Core Student Community",
    shortTagline:
      "Peer-led public speaking, debates, JAM, mock presses, and campus representation.",
    category: "Soft Skills & Leadership",
    description:
      "The foundational student network powering InteractUp's campus chapters, peer mentoring, and regular communication practice through impromptu speaking (JAM), debates, mock presses, and collaborative discussions.",
    audience: ["student", "college"],
    benefits: [
      "Peer-to-peer communication and JAM practice",
      "Cross-campus student networking and chapters",
      "Exposure to collaborative leadership roles",
      "Direct access to flagship InteractUp programs",
    ],
    format: "Ongoing community & campus chapters",
    engagementStyle: "structured",
    goals: ["community", "leadership", "speaking"],
    officialUrl: OFFICIAL_LINKS.whatsappCommunity,
    highlight: true,
  },
  {
    id: "init-fluency-weekend",
    slug: "fluency-weekend-sessions",
    title: "Fluency & Weekend Sessions",
    shortTagline:
      "Practical spoken-English fluency and guided weekend speaking practice.",
    category: "Soft Skills & Leadership",
    description:
      "Recurring weekend sessions designed to help learners overcome stage fright and build natural fluency through spontaneous speaking drills, structured listening, and supportive peer feedback.",
    audience: ["student", "professional"],
    benefits: [
      "Guided impromptu speaking exercises",
      "Constructive peer fluency feedback",
      "Confidence building for interviews and presentations",
      "Consistent, approachable weekend format",
    ],
    format: "Weekend speaking cohorts",
    engagementStyle: "drop-in",
    goals: ["speaking", "career"],
    officialUrl: OFFICIAL_LINKS.speakerBooth,
  },
  {
    id: "init-inspiretalk",
    slug: "inspiretalk",
    title: "InspireTalk",
    shortTagline:
      "Public-speaking showcases, debate forums, and storytelling stages.",
    category: "Soft Skills & Leadership",
    description:
      "InteractUp's speaking showcase and debate forum built to help students and young professionals conquer stage fear, sharpen rebuttal and storytelling skills, and speak with conviction. Part of an ecosystem reporting 120+ speaking and debate showcases.",
    audience: ["student", "professional", "college"],
    benefits: [
      "Showcase and debate stage experience",
      "Structured argument and rebuttal practice",
      "Storytelling and audience-engagement polish",
      "Cross-community speaker visibility",
    ],
    format: "Showcases, debates & speaker forums",
    engagementStyle: "structured",
    goals: ["speaking", "leadership"],
    officialUrl: OFFICIAL_LINKS.speakerBooth,
    highlight: true,
  },
  {
    id: "init-theatre-group",
    slug: "theatre-group",
    title: "Theatre Group",
    shortTagline:
      "Expressive workshops using improvisation, role-play, and ensemble performance.",
    category: "Soft Skills & Leadership",
    description:
      "A creative performance circle using theatre workshops, improvisation, and collaborative storytelling to strengthen voice modulation, body language, emotional intelligence, and stage presence.",
    audience: ["student"],
    benefits: [
      "Voice modulation and confident body language",
      "Spontaneous improvisation under pressure",
      "Creative teamwork and ensemble collaboration",
      "Expressive storytelling beyond slides",
    ],
    format: "Theatre workshops & ensemble sessions",
    engagementStyle: "hands-on",
    goals: ["speaking", "community"],
    officialUrl: OFFICIAL_LINKS.whatsappCommunity,
  },

  // B. Careers & Professional Development
  {
    id: "init-professionals",
    slug: "interactup-professionals",
    title: "InteractUp Professionals",
    shortTagline:
      "Cross-industry networking, mentorship, co-founder matchmaking, and referrals.",
    category: "Careers & Professional Development",
    description:
      "A dedicated track connecting working professionals, startup operators, and senior students for cross-industry networking meetups, peer feedback, mentorship, co-founder matchmaking, and career referrals.",
    audience: ["professional", "founder", "company"],
    benefits: [
      "Cross-industry peer networking meetups",
      "Mentorship and candid career check-ins",
      "Co-founder and collaborator discovery",
      "Bridge between talent and partner teams",
    ],
    format: "Networking meetups & career circles",
    engagementStyle: "drop-in",
    goals: ["career", "community", "brand-partnership"],
    officialUrl: OFFICIAL_LINKS.linkedin,
    highlight: true,
  },
  {
    id: "init-mind-nutrients",
    slug: "mind-nutrients",
    title: "Mind Nutrients",
    shortTagline:
      "Small-group upskilling where builders study complex topics and teach under timers.",
    category: "Careers & Professional Development",
    description:
      "A focused learning cohort where participants unpack modern topics—such as AI workflows, policy, valuation, and technology systems—in small groups and teach them back under strict timers to sharpen rapid thought structuring.",
    audience: ["student", "professional"],
    benefits: [
      "Structured synthesis of complex modern topics",
      "Rapid thought-structuring under timed teaching",
      "Small-group collaborative peer learning",
      "Clarity for interviews, pitches, and leadership",
    ],
    format: "Small-group study & timed teach-back cohorts",
    engagementStyle: "structured",
    goals: ["career", "speaking", "leadership"],
    officialUrl: OFFICIAL_LINKS.website,
  },
  {
    id: "init-linkedin-branding",
    slug: "linkedin-personal-branding",
    title: "LinkedIn Personal Branding",
    shortTagline:
      "Translate real projects and ideas into a credible professional presence.",
    category: "Careers & Professional Development",
    description:
      "Practical guidance for positioning your work authentically on LinkedIn, structuring clear posts, showcasing campus or live projects effectively, and building inbound professional relationships.",
    audience: ["student", "professional", "founder"],
    benefits: [
      "Clear profile positioning and narrative",
      "Structured writing and visibility habits",
      "Project and achievement articulation",
      "Professional networking readiness",
    ],
    format: "Workshops & peer profile reviews",
    engagementStyle: "drop-in",
    goals: ["career", "leadership"],
    officialUrl: OFFICIAL_LINKS.linkedin,
  },

  // C. Entrepreneurship & Execution
  {
    id: "init-live-projects",
    slug: "live-projects",
    title: "Live Projects",
    shortTagline:
      "Applied mystery audits, fixed asset audits, stock audits, and youth research.",
    category: "Entrepreneurship & Execution",
    description:
      "Hands-on execution tracks connecting coordinated student teams with companies and brands for mystery audits, fixed asset audits, stock audits, youth research, and campus activations.",
    audience: ["student", "college", "company"],
    benefits: [
      "Real-world field execution beyond theory",
      "Structured audit and research discipline",
      "Portfolio-worthy practical exposure",
      "Direct brand and institutional collaboration",
    ],
    format: "Project-based execution tracks",
    engagementStyle: "hands-on",
    goals: ["projects", "career", "brand-partnership"],
    officialUrl: OFFICIAL_LINKS.website,
    highlight: true,
  },
  {
    id: "init-blueprint-syndicate",
    slug: "blueprint-syndicate",
    title: "Blueprint Syndicate",
    shortTagline:
      "Collaborative partner track to co-create business ideas and co-lead startups.",
    category: "Entrepreneurship & Execution",
    description:
      "A collaborative partner initiative inside InteractUp where members co-create business ideas, structure venture blueprints, and co-lead early-stage startup projects together.",
    audience: ["founder", "professional", "student"],
    benefits: [
      "Co-create structured business blueprints",
      "Co-lead early-stage execution initiatives",
      "Peer review of models and strategy",
      "Accountability alongside committed builders",
    ],
    format: "Collaborative venture syndicates",
    engagementStyle: "hands-on",
    goals: ["startup", "projects", "leadership"],
    officialUrl: OFFICIAL_LINKS.website,
    highlight: true,
  },
  {
    id: "init-startup-group",
    slug: "start-up-group",
    title: "Start-Up Group",
    shortTagline:
      "Builders, early-stage founders, pitching forums, and peer feedback.",
    category: "Entrepreneurship & Execution",
    description:
      "An entrepreneurship ecosystem supporting aspiring founders and builders with startup check-ins, concept validation, pitch refinement, and connections to fellow operators.",
    audience: ["founder", "student", "professional"],
    benefits: [
      "Founder check-ins and candid feedback",
      "Pitch refinement and storytelling reps",
      "Early-stage idea validation discussions",
      "Builder and collaborator network",
    ],
    format: "Founder huddles & pitching forums",
    engagementStyle: "hands-on",
    goals: ["startup", "community"],
    officialUrl: OFFICIAL_LINKS.whatsappCommunity,
    highlight: true,
  },

  // D. Community, Wellbeing & Global
  {
    id: "init-connect-circle",
    slug: "connect-circle",
    title: "Connect Circle",
    shortTagline:
      "Peer-led circles for open conversation, belonging, and mutual support.",
    category: "Community, Wellbeing & Global",
    description:
      "Welcoming peer-led Connect Circles centered on genuine conversations, personal wellbeing, overcoming isolation, and building supportive relationships across the community.",
    audience: ["student", "professional"],
    benefits: [
      "Judgment-free peer conversations",
      "Supportive focus on growth and wellbeing",
      "Cross-campus friendships and belonging",
      "Easy entry point for first-time members",
    ],
    format: "Peer-led Connect Circles",
    engagementStyle: "drop-in",
    goals: ["community"],
    officialUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: "init-social",
    slug: "interactup-social",
    title: "InteractUp Social",
    shortTagline:
      "Social-impact outreach, volunteering drives, and civic participation.",
    category: "Community, Wellbeing & Global",
    description:
      "The social-outreach extension of InteractUp mobilizing youth volunteers toward awareness campaigns, community drives, and grounded civic engagement.",
    audience: ["student", "college", "company"],
    benefits: [
      "Volunteering and outreach coordination",
      "Empathy-driven team leadership",
      "Meaningful community impact exposure",
      "Collaboration with institutions and partners",
    ],
    format: "Campaigns, outreach & volunteering",
    engagementStyle: "hands-on",
    goals: ["community", "leadership", "brand-partnership"],
    officialUrl: OFFICIAL_LINKS.website,
  },
  {
    id: "init-international",
    slug: "interactup-international",
    title: "InteractUp International",
    shortTagline:
      "Cross-border public speaking cohorts, extempore battles, and global dialogue.",
    category: "Community, Wellbeing & Global",
    description:
      "The global extension of InteractUp hosting cross-border public speaking cohorts, debates, and extempore discussions connecting students and working professionals internationally.",
    audience: ["student", "professional", "founder", "college"],
    benefits: [
      "Cross-border communication and debate",
      "Global peer perspectives and dialogue",
      "Extempore readiness across contexts",
      "International collaboration mindset",
    ],
    format: "Cross-border cohorts & global debates",
    engagementStyle: "structured",
    goals: ["community", "speaking", "career"],
    officialUrl: OFFICIAL_LINKS.website,
  },
];

export function getInitiativeBySlug(slug: string): Initiative | undefined {
  return INITIATIVES.find((item) => item.slug === slug);
}
