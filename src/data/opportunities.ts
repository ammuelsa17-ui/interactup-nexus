import { Opportunity } from "@/types";
import { OFFICIAL_LINKS } from "@/lib/constants";

/**
 * Content accuracy note:
 * Every item clearly distinguishes Active / Evergreen programs, Upcoming cycles,
 * and Completed / Past projects — with original official source labels and
 * zero fabricated deadlines or fictional active registrations.
 */
export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp-speaker-booth",
    title: "Speaker Booth — 30-Second Speaking Challenge",
    type: "Workshops",
    description:
      "Practice structured, concise speaking with InteractUp's existing official 30-second speaking challenge. Built for rapid articulation before interviews, debates, or pitches.",
    audience: ["student", "professional", "founder"],
    eligibility: "Open to students, young professionals, and aspiring speakers",
    status: "active",
    dateNote: "Evergreen tool — available anytime",
    initiativeSlug: "inspiretalk",
    applicationUrl: OFFICIAL_LINKS.speakerBooth,
    sourceLabel: "Official InteractUp tool (interactup.in/booth)",
    sourceUrl: OFFICIAL_LINKS.speakerBooth,
  },
  {
    id: "opp-community-circles",
    title: "Official WhatsApp Community & Connect Circles",
    type: "Volunteering",
    description:
      "Join InteractUp's public community hub for cohort announcements, peer-led Connect Circles, speaking updates, and onboarding across initiatives.",
    audience: ["student", "professional", "founder", "college"],
    eligibility: "Open to youth, students, professionals, and builders",
    status: "active",
    dateNote: "Ongoing public community access",
    initiativeSlug: "connect-circle",
    applicationUrl: OFFICIAL_LINKS.whatsappCommunity,
    sourceLabel: "Official WhatsApp Community Invite",
    sourceUrl: OFFICIAL_LINKS.whatsappCommunity,
  },
  {
    id: "opp-fluency-circle",
    title: "Fluency & Weekend Speaking Sessions",
    type: "Workshops",
    description:
      "Recurring weekend sessions centered on spoken-English fluency, spontaneous speaking practice, and supportive peer feedback.",
    audience: ["student", "professional"],
    eligibility: "Open to learners building spoken-English confidence",
    status: "active",
    dateNote: "Ongoing track — confirm next session via WhatsApp community",
    initiativeSlug: "fluency-weekend-sessions",
    applicationUrl: OFFICIAL_LINKS.whatsappCommunity,
    sourceLabel: "InteractUp official ecosystem (interactup.in)",
    sourceUrl: OFFICIAL_LINKS.website,
  },
  {
    id: "opp-campus-chapter",
    title: "Campus Chapter & University Immersion Collaborations",
    type: "Competitions",
    description:
      "Institutional collaboration track for establishing campus chapters, hosting speaking showcases, and coordinating customized immersion experiences.",
    audience: ["college", "student"],
    eligibility: "Colleges, universities, student councils, and institutional cells",
    status: "active",
    dateNote: "Ongoing institutional enquiries — no fixed deadline",
    initiativeSlug: "core-student-community",
    applicationUrl: OFFICIAL_LINKS.website,
    sourceLabel: "InteractUp institutional offerings (interactup.in)",
    sourceUrl: OFFICIAL_LINKS.website,
  },
  {
    id: "opp-live-audits",
    title: "Corporate Field Audit & Youth Research Track",
    type: "Live projects",
    description:
      "Engagement-based project track spanning mystery audits, fixed asset audits, stock audits, youth research, and campus activations.",
    audience: ["student", "college", "company"],
    eligibility: "Partner brands and coordinated student teams",
    status: "upcoming",
    dateNote: "Cycle-based intake; launched per partner brief",
    initiativeSlug: "live-projects",
    applicationUrl: undefined,
    sourceLabel: "InteractUp Live Projects track (interactup.in)",
    sourceUrl: OFFICIAL_LINKS.website,
  },
  {
    id: "opp-startup-builders",
    title: "Start-Up Group & Blueprint Syndicate Co-Creation",
    type: "Entrepreneurship",
    description:
      "Collaborative builder track to co-create business blueprints, refine early-stage pitches, and connect with fellow founders.",
    audience: ["founder", "student", "professional"],
    eligibility: "Aspiring founders, operators, and early-stage builders",
    status: "upcoming",
    dateNote: "Cohort timing confirmed via official community channels",
    initiativeSlug: "blueprint-syndicate",
    applicationUrl: undefined,
    sourceLabel: "InteractUp Entrepreneurship ecosystem (interactup.in)",
    sourceUrl: OFFICIAL_LINKS.website,
  },
  {
    id: "opp-linkedin-branding",
    title: "LinkedIn Personal Branding Workshops",
    type: "Workshops",
    description:
      "Practical peer reviews and positioning frameworks to turn campus work, audits, and projects into a credible professional presence.",
    audience: ["student", "professional", "founder"],
    eligibility: "Open to students, early-career professionals, and founders",
    status: "upcoming",
    dateNote: "Periodic workshops — check official channels for schedule",
    initiativeSlug: "linkedin-personal-branding",
    applicationUrl: OFFICIAL_LINKS.linkedin,
    sourceLabel: "InteractUp LinkedIn Company Page",
    sourceUrl: OFFICIAL_LINKS.linkedin,
  },
  {
    id: "opp-past-showcases",
    title: "Prior Speaking & Debate Showcase Series",
    type: "Competitions",
    description:
      "Completed showcase archive reflecting InteractUp's organization-reported 120+ public-speaking, debate, and extempore events over its journey.",
    audience: ["student", "college"],
    eligibility: "Completed archive — not an active registration",
    status: "completed",
    dateNote: "Past project archive (closed)",
    initiativeSlug: "inspiretalk",
    applicationUrl: undefined,
    sourceLabel: "Organization-reported milestone archive",
    sourceUrl: OFFICIAL_LINKS.website,
  },
];
