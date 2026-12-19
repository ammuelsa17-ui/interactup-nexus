import { Opportunity } from "@/types";
import { OFFICIAL_LINKS } from "@/lib/constants";

/**
 * Note on content accuracy:
 * We deliberately avoid fabricating live event deadlines, unverified URLs,
 * or presenting historical announcements (such as May 2026 posts) as current
 * December 2026 registrations.
 */
export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp-speaker-booth",
    title: "Speaker Booth — 30-Second Speaking Challenge",
    type: "Workshops",
    description:
      "Practice structured, concise thinking with InteractUp's existing official 30-second speaking challenge. Ideal for sharpening clarity before interviews, debates, or pitches.",
    audience: ["student", "professional", "founder"],
    eligibility: "Open to students, young professionals, and aspiring speakers",
    status: "open",
    dateNote: "Always available via official tool",
    initiativeSlug: "inspiretalk",
    applicationUrl: OFFICIAL_LINKS.speakerBooth,
    sourceNote: "Official InteractUp Speaker Booth tool",
  },
  {
    id: "opp-fluency-circle",
    title: "Fluency & Weekend Speaking Cohort",
    type: "Workshops",
    description:
      "Join recurring weekend practice sessions focused on spontaneous speaking, vocabulary comfort, and peer feedback in a welcoming group format.",
    audience: ["student", "professional"],
    eligibility: "Open to learners looking to build spoken English confidence",
    status: "open",
    dateNote: "Recurring weekend schedule — confirm cohort dates officially",
    initiativeSlug: "fluency-weekend-sessions",
    applicationUrl: OFFICIAL_LINKS.website,
    sourceNote: "Listed on official InteractUp ecosystem",
  },
  {
    id: "opp-live-audits",
    title: "Applied Field Audit & Youth Research Track",
    type: "Live projects",
    description:
      "Participate in structured brand execution tracks spanning mystery audits, fixed asset audits, stock audits, and youth market research.",
    audience: ["student", "college", "company"],
    eligibility: "Students and partner campuses coordinated via InteractUp",
    status: "upcoming",
    dateNote: "Cycle-based intake; partner briefs released per engagement",
    initiativeSlug: "live-projects",
    applicationUrl: undefined,
    sourceNote: "Project track documented on official website",
  },
  {
    id: "opp-campus-chapter",
    title: "Campus Chapter & Institutional Collaboration",
    type: "Competitions",
    description:
      "Partner with InteractUp to host speaking showcases, competitions, campus projects, and internship-readiness pathways at your institution.",
    audience: ["college", "student"],
    eligibility: "Colleges, student councils, and institutional placement cells",
    status: "open",
    dateNote: "Ongoing institutional enquiries",
    initiativeSlug: "core-student-community",
    applicationUrl: undefined,
    sourceNote: "Institutional partnership offering",
  },
  {
    id: "opp-startup-builders",
    title: "Start-Up Group & Blueprint Syndicate Intake",
    type: "Entrepreneurship",
    description:
      "Connect with builders, refine venture blueprints, practice investor-ready pitches, and collaborate on structured product execution.",
    audience: ["founder", "student", "professional"],
    eligibility: "Aspiring founders, student builders, and operators",
    status: "upcoming",
    dateNote: "Confirm next builder cycle via official channels",
    initiativeSlug: "start-up-group",
    applicationUrl: undefined,
    sourceNote: "Official entrepreneurship ecosystem track",
  },
  {
    id: "opp-linkedin-sprint",
    title: "LinkedIn Personal Branding Clinic",
    type: "Workshops",
    description:
      "Learn how to position projects, structure clear posts, and build credible professional visibility for internships and early-career roles.",
    audience: ["student", "professional", "founder"],
    eligibility: "Open to students, job seekers, and young founders",
    status: "open",
    dateNote: "Ongoing community track",
    initiativeSlug: "linkedin-personal-branding",
    applicationUrl: OFFICIAL_LINKS.linkedin,
    sourceNote: "Career & professional development track",
  },
  {
    id: "opp-social-drives",
    title: "InteractUp Social Volunteering Drives",
    type: "Volunteering",
    description:
      "Contribute time and coordination skills to community awareness drives and youth-led social initiatives.",
    audience: ["student", "college"],
    eligibility: "Open to youth volunteers and campus clubs",
    status: "upcoming",
    dateNote: "Scheduled by chapter and campaign",
    initiativeSlug: "interactup-social",
    applicationUrl: undefined,
    sourceNote: "Community & wellbeing ecosystem track",
  },
  {
    id: "opp-past-showcases",
    title: "Prior Speaking & Debate Showcase Series",
    type: "Competitions",
    description:
      "Historical showcase archive reflecting InteractUp's organization-reported 120+ public-speaking and debate events across its community journey.",
    audience: ["student", "college"],
    eligibility: "Historical reference only — not an active registration",
    status: "historical",
    dateNote: "Historical program archive",
    initiativeSlug: "inspiretalk",
    applicationUrl: undefined,
    sourceNote: "Historical reference; separated from active listings",
  },
];
