import { REPORTED_FIGURES } from "@/lib/constants";

export const IMMERSION_STAGES = [
  {
    step: "01",
    title: "Applied Simulation",
    description:
      "Student cohorts work through ambiguous briefs, live market constraints, and limited resources rather than passive slide decks.",
  },
  {
    step: "02",
    title: "Facilitated Debrief",
    description:
      "External facilitators unpack decisions, team dynamics, communication breakdowns, and implicit assumptions after each round.",
  },
  {
    step: "03",
    title: "360° Observation",
    description:
      "Structured behavioral tracking reviews analytical clarity, composure under pressure, and leadership habits beyond exam grades.",
  },
  {
    step: "04",
    title: "Faculty Insights",
    description:
      "Partner institutions receive qualitative cohort summaries highlighting strengths and practical growth areas for follow-up.",
  },
] as const;

export const IMMERSION_ARENAS = [
  {
    title: "AdMack",
    category: "Marketing & Persuasion",
    description:
      "Translating unexpected product briefs into coherent, persuasive campaign concepts under strict time limits.",
  },
  {
    title: "Business Pitch",
    category: "Strategy & Defense",
    description:
      "Converting conceptual ideas into defensible business presentations evaluated on clarity, structure, and poise.",
  },
  {
    title: "Spotlight Arena & Creative Showdown",
    category: "Expression & Teamwork",
    description:
      "Spontaneous public speaking, stage composure, and unconventional team execution challenges.",
  },
  {
    title: "InteractUp Credits",
    category: "Simulation Mechanic",
    description:
      "A fictional in-programme currency used solely inside immersion simulations to encourage strategic allocation and healthy competition.",
  },
] as const;

export const COLLEGE_VALUE_PILLARS = [
  {
    id: "student-development",
    code: "A",
    title: "Student Development",
    items: [
      "Communication & structured speaking",
      "Peer-led leadership responsibilities",
      "Collaborative teamwork & accountability",
      "Critical thinking under time pressure",
      "Confidence beyond classroom settings",
    ],
  },
  {
    id: "career-readiness",
    code: "B",
    title: "Career Readiness",
    items: [
      "CV review & positioning (confirm cycle)",
      "Mock interviews & articulation reps",
      "Public speaking & executive presence",
      "Business & consulting challenges",
      "Cross-industry networking exposure",
    ],
  },
  {
    id: "practical-learning",
    code: "C",
    title: "Practical Learning",
    items: [
      "Applied market & team simulations",
      "Youth & market research assignments",
      "Live field audits (partner-scoped)",
      "Debate, JAM & Mock Press formats",
      "Customizable University Immersion tracks",
    ],
  },
  {
    id: "institutional-benefits",
    code: "D",
    title: "Institutional Benefits",
    items: [
      "Sustained student engagement calendar",
      "Structured campus chapter culture",
      "Leadership roles across departments",
      "Inter-college showcase participation",
      "Documentation of student achievements",
    ],
  },
] as const;

export const CHAPTER_SUPPORT_ITEMS = [
  "Chapter onboarding & charter briefing",
  "Defined student leadership & role framework",
  "Suggested annual activity calendar",
  "Access to relevant InteractUp initiatives",
  "Event & showcase coordination guidance",
  "Connectivity with the national student community",
  "Structured reporting & progress review documentation",
] as const;

export const CHAPTER_JOURNEY = [
  {
    step: "01",
    title: "College expresses interest",
    description:
      "Institutional leadership, faculty coordinators, or student councils share goals via the enquiry form.",
  },
  {
    step: "02",
    title: "Institutional discussion",
    description:
      "Alignment conversation on student cohort priorities, academic calendar, and preferred formats.",
  },
  {
    step: "03",
    title: "Chapter approval & onboarding",
    description:
      "Formal sign-off and confirmation of terms, point of contact, and approved initiative scope.",
  },
  {
    step: "04",
    title: "Student leadership formation",
    description:
      "Selection and briefing of campus leads responsible for peer communication and scheduling.",
  },
  {
    step: "05",
    title: "Activity planning",
    description:
      "Scheduling debates, workshops, speaking showcases, or applied project sprints around exams.",
  },
  {
    step: "06",
    title: "Initiative execution",
    description:
      "Delivering sessions with consistent participation tracking and reflective debriefs.",
  },
  {
    step: "07",
    title: "Progress review",
    description:
      "End-of-cycle summary of participation, student feedback, and priorities for the next term.",
  },
] as const;

export const CORPORATE_OPPORTUNITIES = [
  {
    title: "Mystery Audits",
    description:
      "Discreet, structured field observations assessing service consistency and customer experience.",
  },
  {
    title: "Fixed Asset & Stock Audits",
    description:
      "Disciplined verification and inventory reconciliation supported by coordinated student teams.",
  },
  {
    title: "Consent-Based Youth Research",
    description:
      "Surveys, focus conversations, and qualitative perspectives gathered transparently from consenting youth cohorts.",
  },
  {
    title: "Campus Activations & Competitions",
    description:
      "Student competitions, speaking battles, and brand challenges hosted within academic environments.",
  },
  {
    title: "Industry Talks & Workshops",
    description:
      "Practitioner-led sessions connecting corporate leaders with early-career students and professionals.",
  },
  {
    title: "Career & Talent Initiatives",
    description:
      "CV clinics, mock interviews, and skill-development sprints supporting mutual talent discovery.",
  },
] as const;

export interface EventArchiveEntry {
  slug: string;
  title: string;
  category: "Competition" | "Leadership Talk" | "Workshop" | "Immersion" | "Showcase";
  status: "Recurring Format" | "Published Showcase" | "Archive — Date TBC";
  summary: string;
  sourceLabel: string;
  /** Optional override when the poster lives in `hero/` or `initiatives/` rather than `events/`. */
  photoPath?: string;
  /** Optional plain-language audience takeaway grounded strictly in verified format details. */
  audienceValue?: string;
  activities: string[];
  outcomes: string;
}

/**
 * Strictly grounded in public InteractUp website/event references.
 * Specific unverified dates, venues, and speaker names are intentionally
 * omitted until confirmed by InteractUp leadership.
 */
export const EVENTS_MEDIA_ITEMS: EventArchiveEntry[] = [
  {
    slug: "the-intense-speaking-battle",
    title: "The Intense Speaking Battle",
    category: "Competition",
    status: "Published Showcase",
    summary:
      "A competitive public-speaking and impromptu debating tournament focused on thinking clearly under pressure, conquering stage anxiety, and dynamic expression.",
    sourceLabel: "Referenced on interactup.in and public LinkedIn coverage",
    activities: [
      "Impromptu speaking rounds",
      "Structured rebuttal & debate rounds",
      "Peer & evaluator feedback",
    ],
    outcomes:
      "Edition dates, venues, and session highlights are published per cycle.",
  },
  {
    slug: "leadership-talks-bain",
    title: "Leadership Talk: Breaking Myths, Building Leaders (VP, Bain & Company)",
    category: "Leadership Talk",
    status: "Published Showcase",
    summary:
      "Live virtual leadership session featuring Shailendra Singh, Vice President at Bain & Company (MBB: McKinsey & Company, Bain & Company, Boston Consulting Group), on unconventional paths and real leadership.",
    sourceLabel: "Official InteractUp gallery",
    activities: [
      "Breaking myths about entering MBB without IIM ABC",
      "Insights from consulting leadership across McKinsey, Bain & BCG",
      "Live virtual speaker session",
    ],
    outcomes:
      "Published as part of InteractUp's Leadership Talk series. Session highlights vary by edition.",
  },
  {
    slug: "consulting-pitch-extempore",
    title: "Consulting, Business Pitch & Extempore Showcases",
    category: "Showcase",
    status: "Published Showcase",
    summary:
      "Applied business pitch and consulting-style challenge formats challenging teams to break down problems, present defensible solutions, and answer cross-questions.",
    sourceLabel: "Official InteractUp showcase directory",
    activities: [
      "Problem framing & case breakdown",
      "Timed business pitching",
      "Extempore Q&A defense",
    ],
    outcomes:
      "Case formats, pitch decks, and participant outcomes vary by edition.",
  },
  {
    slug: "leadership-talks-series",
    title: "Leadership Talks & Personal Branding Sessions",
    category: "Leadership Talk",
    status: "Recurring Format",
    summary:
      "Interactive speaker sessions covering career clarity, communication habits, leadership mindset, and authentic LinkedIn personal branding.",
    sourceLabel: "Official InteractUp announcements",
    activities: [
      "Speaker perspective & fireside discussion",
      "Audience Q&A",
      "Practical career takeaways",
    ],
    outcomes:
      "Guest speakers and session schedules are announced ahead of each live edition.",
  },
  {
    slug: "mock-press-and-jam",
    title: "Mock Press & JAM (Just-A-Minute) Forums",
    category: "Workshop",
    status: "Recurring Format",
    summary:
      "High-energy simulation exercises where participants respond to rapid cross-examination or deliver concise 60-second speeches without hesitation.",
    sourceLabel: "Official InteractUp programme guide",
    activities: [
      "Rapid-fire mock media questioning",
      "One-minute spontaneous speaking drills",
      "Listening & composure debriefs",
    ],
    outcomes:
      "Recurring practice format designed to build fluency, listening discipline, and stage composure.",
  },
  {
    slug: "university-immersion-new-delhi",
    title: "University Immersion Programme — New Delhi Edition",
    category: "Immersion",
    status: "Recurring Format",
    summary:
      "Multi-day customizable experiential programme combining applied simulations (AdMack, Business Pitch, Spotlight Arena), facilitated debriefs, and faculty summaries.",
    sourceLabel: "interactup.in/immersion.html",
    activities: [
      "Applied market simulations",
      "Facilitated debrief sessions",
      "360° behavioral observation",
    ],
    outcomes:
      "Cohort investment and campus-specific dates are confirmed directly with institutional leadership.",
  },
];

/**
 * Archived / previously published official InteractUp events & workshops.
 * Strictly grounded in installed official interactup.in gallery posters.
 * Dates/years are omitted where unconfirmed; speaker employers are context
 * only and never represent corporate partnerships.
 */
export const PAST_EVENTS_ARCHIVE: EventArchiveEntry[] = [
  {
    slug: "hustle-and-market-workshop",
    title: "Hustle & Market — Connaught Place Challenge",
    category: "Competition",
    status: "Archive — Date TBC",
    summary:
      "In-person live market challenge in Connaught Place where participants started with ₹100 and aimed to turn it into ₹1,000 through ethical, creative strategies.",
    sourceLabel: "Official InteractUp gallery",
    audienceValue:
      "Demonstrates applied marketing, negotiation, teamwork, and real-world problem-solving beyond classroom case studies.",
    activities: [
      "Live ₹100-to-₹1,000 market execution sprint",
      "Real-world customer pitching & negotiation",
      "Ethical creative problem-solving in teams",
    ],
    outcomes:
      "Archived in-person challenge format. No unverified participant totals or financial outcomes are claimed.",
  },
  {
    slug: "turncoat-debate",
    title: "Turncoat Debate Practice Forum",
    category: "Workshop",
    status: "Archive — Date TBC",
    summary:
      "Structured impromptu practice ground where speakers argue both for and against the same motion, switching stances on cue to sharpen mental agility.",
    sourceLabel: "Official InteractUp gallery",
    audienceValue:
      "Builds structured persuasion, rapid stance switching, and balanced reasoning useful for placements and inter-college debates.",
    activities: [
      "Alternating For/Against arguments on one topic",
      "Instant mid-speech stance transitions",
      "Outplaying one's own prior arguments constructively",
    ],
    outcomes:
      "Archived speaking practice format documented on interactup.in.",
  },
  {
    slug: "finance-careers-cfa",
    title: "Breaking Into Finance: CA, CFA & Careers",
    category: "Leadership Talk",
    status: "Archive — Date TBC",
    summary:
      "Online career dialogue examining CA and CFA pathways, MBA trade-offs, interview readiness, and personal branding with CA Sai Charan and Unnati Jain.",
    sourceLabel: "Official InteractUp gallery",
    audienceValue:
      "Provides early-career finance students with candid perspective on qualification paths and interview preparation. Speaker employers denote speaker background only.",
    activities: [
      "Comparing CA, CFA, and MBA career trajectories",
      "Interview readiness and personal branding takeaways",
      "Open-for-all interactive career Q&A",
    ],
    outcomes:
      "Archived speaker session poster. Individual speaker employers are not represented as InteractUp corporate partners.",
  },
  {
    slug: "the-orators-arena",
    title: "The Orator's Arena: Battle of Minds",
    category: "Competition",
    status: "Archive — Date TBC",
    summary:
      "Small-cohort virtual competition combining public speaking challenges, critical thinking drills, extempore sparks, intense discussions, and a case battle.",
    sourceLabel: "Official InteractUp gallery",
    photoPath: "/images/interactup/hero/hero-main",
    audienceValue:
      "Helps students practice spontaneous thinking, structured persuasion, and real-time case defense in an intimate 10-seat format.",
    activities: [
      "Public speaking & extempore sparks",
      "Critical thinking & intense discussions",
      "Timed case battle rounds",
    ],
    outcomes:
      "Archived competition edition documented on interactup.in.",
  },
  {
    slug: "cv-reviews-mock-interviews",
    title: "Free CV Reviews & Mock Interviews",
    category: "Showcase",
    status: "Archive — Date TBC",
    summary:
      "Open-for-all career readiness format providing practical CV feedback and structured mock interview practice to help learners present their work clearly.",
    sourceLabel: "Official InteractUp gallery",
    photoPath: "/images/interactup/initiatives/pillar-careers",
    audienceValue:
      "Directly supports college placement preparation and early-career job readiness without paywalls.",
    activities: [
      "Individual CV structure & positioning feedback",
      "Structured mock interview practice",
      "Confidence-building articulation drills",
    ],
    outcomes:
      "Documented open career-readiness format from the official InteractUp gallery.",
  },
  {
    slug: "inspiretalk-consulting-unlocked",
    title: "InspireTalk: Consulting Unlocked with Rajeev Tiwary",
    category: "Leadership Talk",
    status: "Archive — Date TBC",
    summary:
      "Live online InspireTalk session exploring consulting journeys, M&A fundamentals, resume and interview readiness, and international perspective.",
    sourceLabel: "Official InteractUp gallery",
    audienceValue:
      "Gives aspiring consultants and students practical clarity on consulting expectations and structured interview habits. Institutions listed reflect speaker background only.",
    activities: [
      "Real consulting & M&A career insights",
      "Resume and interview preparation guidance",
      "Student career-building Q&A",
    ],
    outcomes:
      "Archived InspireTalk session poster documented on interactup.in.",
  },
];

export const ALL_EVENT_ITEMS: EventArchiveEntry[] = [
  ...EVENTS_MEDIA_ITEMS,
  ...PAST_EVENTS_ARCHIVE,
];

export const IMPACT_METHODOLOGY = [
  {
    metric: `${REPORTED_FIGURES.communityMembers.toLocaleString("en-IN")}+ Community Members`,
    status: "Organization-reported",
    context: REPORTED_FIGURES.communityMembersNote,
  },
  {
    metric: `${REPORTED_FIGURES.campusReach}+ Campus Reach`,
    status: "Organization-reported",
    context: REPORTED_FIGURES.campusReachNote,
  },
  {
    metric: `${REPORTED_FIGURES.speakingShowcases}+ Speaking & Debate Showcases`,
    status: "Organization-reported",
    context: REPORTED_FIGURES.speakingShowcasesNote,
  },
  {
    metric: `${REPORTED_FIGURES.specializedInitiatives} Specialized Initiatives`,
    status: "Verified in directory",
    context: REPORTED_FIGURES.specializedInitiativesNote,
  },
] as const;

export const EXCLUDED_CLAIMS = [
  {
    item: "98% anxiety reduction claim",
    reason:
      "Excluded pending published survey methodology, sample size, baseline measurement, and supporting dataset.",
  },
  {
    item: "May 2026 event announcements",
    reason:
      "Excluded from current announcements as of December 2026 to avoid presenting historical updates as active.",
  },
  {
    item: "20-year profit endowment / demerit-based distributions",
    reason:
      "Excluded from public institutional pages pending formal legal and leadership governance review.",
  },
] as const;

export const GOVERNANCE_ROLES = [
  {
    tier: "National Coordination",
    title: "Executive & Core Committee Structure",
    description:
      "InteractUp's public site references a National Core Committee Directory overseeing ecosystem coordination, programme standards, and institutional outreach.",
    status: "Approved names, photos & biographies pending",
  },
  {
    tier: "Initiative Leads",
    title: "Programme & Track Stewards",
    description:
      "Dedicated coordinators supporting individual initiatives across speaking, fluency, careers, startups, live projects, social outreach, and international dialogues.",
    status: "Approved roster pending",
  },
  {
    tier: "Campus Leadership",
    title: "College Chapter Coordinators",
    description:
      "Student leaders nominated at partner colleges to schedule activities, coordinate participation, and interface with national leadership.",
    status: "Confirmed per partner campus",
  },
] as const;

export const CASE_STUDY_TEMPLATE_FIELDS = [
  {
    step: "01",
    label: "Challenge",
    description:
      "Verified brand or operational brief, target regions, and field problem statement.",
  },
  {
    step: "02",
    label: "Approach",
    description:
      "Student team structure, consent/NDA protocol, briefing rubric, and supervision model.",
  },
  {
    step: "03",
    label: "Execution",
    description:
      "Campus or market rollout cadence, field audit checkpoints, and quality verification.",
  },
  {
    step: "04",
    label: "Deliverables",
    description:
      "Structured audit sheets, research findings, or activation reports handed over to partner.",
  },
  {
    step: "05",
    label: "Verified Outcomes",
    description:
      "Permission-cleared client metrics or anonymised outcomes confirmed by the partner.",
  },
] as const;

export const COLLEGE_RESPONSIBILITIES = [
  {
    title: "Campus Venue & Non-Exam Scheduling",
    detail:
      "Designate on-campus halls or seminar spaces and coordinate activity windows outside examination periods.",
    status: "Proposed expectation — pending leadership sign-off",
  },
  {
    title: "Faculty Coordinator Liaison",
    detail:
      "Nominate a faculty point of contact to align chapter plans with institutional, IQAC, or Placement Cell calendars.",
    status: "Proposed expectation — pending leadership sign-off",
  },
  {
    title: "Student Leadership & Consent",
    detail:
      "Support transparent selection of Campus Coordinators and uphold participant consent and photography permissions.",
    status: "Proposed expectation — pending leadership sign-off",
  },
] as const;

export const ANNUAL_IMPACT_FRAMEWORK = [
  {
    section: "Methodology",
    detail: "Counting rules for active vs. cumulative community members, campuses, and events.",
    status: "Definition pending",
  },
  {
    section: "Reporting Period",
    detail: "Explicit academic or calendar year cutoff dates for every published figure.",
    status: "Period pending",
  },
  {
    section: "Sample Sizes",
    detail: "Participant counts and survey response denominators backing any outcome percentages.",
    status: "Data pending",
  },
  {
    section: "Participation Metrics",
    detail: "Verified attendance across speaking showcases, audits, and University Immersion cohorts.",
    status: "Awaiting records",
  },
  {
    section: "Verified Outcomes",
    detail: "Audited institutional feedback, partner deliverables, and documented student progress.",
    status: "Awaiting review",
  },
] as const;
