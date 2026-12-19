export type CommunityCategory =
  | "Workshops"
  | "Debates"
  | "Community"
  | "Networking";

export interface CommunityShowcaseItem {
  id: string;
  title: string;
  category: CommunityCategory;
  caption: string;
  formatLabel: string;
  accent: "lime" | "violet";
  relatedHref: string;
  relatedLabel: string;
}

/**
 * Note on content integrity:
 * No stock photography, fabricated events, dates, or invented member testimonials
 * are presented as InteractUp photography. Cards use clean editorial vector
 * fallbacks highlighting verified formats published on interactup.in.
 */
export const COMMUNITY_SHOWCASE_ITEMS: CommunityShowcaseItem[] = [
  {
    id: "showcase-fluency",
    title: "Fluency & Weekend Speaking Sessions",
    category: "Workshops",
    caption:
      "Structured weekend practice built for spontaneous articulation, active listening, and supportive peer feedback in a low-pressure room.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "lime",
    relatedHref: "/programs/fluency-weekend-sessions",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-linkedin",
    title: "LinkedIn Personal Branding Workshops",
    category: "Workshops",
    caption:
      "Hands-on profile reviews and writing frameworks helping students and young professionals translate real projects into credible digital presence.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "violet",
    relatedHref: "/programs/linkedin-personal-branding",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-inspiretalk",
    title: "InspireTalk & Debate Forums",
    category: "Debates",
    caption:
      "Prepared talks, rebuttals, mock presses, and moderated debates designed to help youth conquer stage fear and think clearly under pressure.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "lime",
    relatedHref: "/programs/inspiretalk",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-extempore",
    title: "Cross-Border Extempore Dialogues",
    category: "Debates",
    caption:
      "Global-facing public speaking and extempore discussions hosted under InteractUp International to broaden perspectives across regions.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "violet",
    relatedHref: "/programs/interactup-international",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-connect-circle",
    title: "Peer-Led Connect Circles",
    category: "Community",
    caption:
      "Welcoming spaces centered on genuine human connection, personal wellbeing, and belonging across a multi-campus youth community.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "lime",
    relatedHref: "/programs/connect-circle",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-social",
    title: "InteractUp Social Outreach",
    category: "Community",
    caption:
      "Youth volunteering drives, awareness initiatives, and civic participation coordinated through student teams and partner groups.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "violet",
    relatedHref: "/programs/interactup-social",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-professionals",
    title: "InteractUp Professionals Meetups",
    category: "Networking",
    caption:
      "Cross-industry conversations connecting early-career professionals, mentors, and senior students for referrals and peer perspective.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "lime",
    relatedHref: "/programs/interactup-professionals",
    relatedLabel: "View initiative",
  },
  {
    id: "showcase-startup",
    title: "Founder Check-Ins & Builder Huddles",
    category: "Networking",
    caption:
      "Collaborative check-ins supporting early-stage founders with candid feedback, co-founder discovery, and execution accountability.",
    formatLabel: "Format spotlight • Media slot ready",
    accent: "violet",
    relatedHref: "/programs/start-up-group",
    relatedLabel: "View initiative",
  },
];

export interface CollegeBenefit {
  id: string;
  step: string;
  title: string;
  summary: string;
  detail: string;
  tag: string;
}

export const COLLEGE_BENEFITS: CollegeBenefit[] = [
  {
    id: "cb-competitions",
    step: "01",
    title: "Campus competitions",
    summary:
      "Co-host speaking showcases, debates, mock presses, and critical-thinking challenges.",
    detail:
      "Engage student communities across departments with structured competitions that strengthen articulation, rebuttal discipline, and confident stage presence.",
    tag: "Engagement",
  },
  {
    id: "cb-rd",
    step: "02",
    title: "Research & development integration",
    summary:
      "Connect student curiosity with structured youth research and problem-solving frameworks.",
    detail:
      "Integrate applied surveys, synthesis exercises, and structured study cohorts alongside academic clubs and institutional innovation cells.",
    tag: "Academics",
  },
  {
    id: "cb-live-projects",
    step: "03",
    title: "Campus live projects",
    summary:
      "Practical field execution spanning mystery audits, fixed asset audits, and stock audits.",
    detail:
      "Give students real-world project discipline and structured reporting experience connected to InteractUp's live brand engagement tracks.",
    tag: "Execution",
  },
  {
    id: "cb-internships",
    step: "04",
    title: "Campus internships",
    summary:
      "Career-readiness pathways aligned with practical exposure and partner collaborations.",
    detail:
      "Bridge campus talent with professional visibility through LinkedIn personal branding clinics, communication practice, and cycle-based partner opportunities.",
    tag: "Careers",
  },
  {
    id: "cb-delegation",
    step: "05",
    title: "International delegation exposure",
    summary:
      "Cross-cultural speaking cohorts and broader global perspectives for ambitious students.",
    detail:
      "Prepare learners to collaborate beyond regional contexts through InteractUp International dialogues, debates, and delegation-readiness exposure.",
    tag: "Global",
  },
  {
    id: "cb-immersion",
    step: "06",
    title: "Campus immersion programs",
    summary:
      "Customizable multi-day immersion experiences combining live market challenges and pitches.",
    detail:
      "Designed around hands-on business pitches, collaborative teamwork, workshops, and experiential learning tailored to institutional cohorts.",
    tag: "Experiential",
  },
  {
    id: "cb-evolving",
    step: "07",
    title: "Evolving benefits disclosed to partner colleges",
    summary:
      "Additional collaboration perks shared directly with confirmed institutional partners.",
    detail:
      "Because partnership models evolve across academic cycles, specific operational terms and newly unlocked benefits are disclosed directly during partner onboarding rather than speculated publicly.",
    tag: "Partner Access",
  },
];

export const SIMULATOR_LEVELS = [
  {
    level: 1,
    name: "Observer",
    description: "Exploring InteractUp initiatives and finding your starting pathway.",
    milestone: "Explored the 5 ecosystem pathways and saved a target track.",
  },
  {
    level: 2,
    name: "Participant",
    description: "Stepping into speaking drills, Connect Circles, or fluency practice.",
    milestone: "Completed a mock 30-second speaking warm-up reflection.",
  },
  {
    level: 3,
    name: "Contributor",
    description: "Sharing clear ideas, peer feedback, and structured reflections.",
    milestone: "Drafted an authentic LinkedIn achievement post in Career Studio.",
  },
  {
    level: 4,
    name: "Builder",
    description: "Applying communication and teamwork to live projects or ventures.",
    milestone: "Mapped a practical problem-solving step inside a project track.",
  },
  {
    level: 5,
    name: "Catalyst",
    description: "Helping peers grow through campus chapters, showcases, or outreach.",
    milestone: "Completed the full Growth Journey demonstration cycle.",
  },
] as const;
