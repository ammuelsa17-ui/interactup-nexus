import { INITIATIVES } from "@/data/initiatives";
import {
  EngagementStyle,
  NavigatorGoal,
  NavigatorProfile,
  NavigatorRecommendation,
} from "@/types";

export const NAVIGATOR_OPTIONS = {
  profiles: [
    {
      id: "student" as NavigatorProfile,
      label: "Student",
      description:
        "Exploring skills, speaking confidence, competitions, or live projects.",
    },
    {
      id: "professional" as NavigatorProfile,
      label: "Young Professional",
      description:
        "Expanding cross-industry network, mentorship, and career presence.",
    },
    {
      id: "founder" as NavigatorProfile,
      label: "Founder / Builder",
      description:
        "Co-creating business blueprints, refining pitches, or finding collaborators.",
    },
    {
      id: "college" as NavigatorProfile,
      label: "College / Campus Leader",
      description:
        "Bringing chapters, speaking showcases, or student projects to campus.",
    },
    {
      id: "company" as NavigatorProfile,
      label: "Corporate / Brand Partner",
      description:
        "Partnering on mystery audits, asset/stock audits, youth research, or activations.",
    },
  ],
  goals: [
    {
      id: "speaking" as NavigatorGoal,
      label: "Public speaking & fluency",
      description: "JAM, debates, storytelling, and stage confidence.",
    },
    {
      id: "career" as NavigatorGoal,
      label: "Career & personal brand",
      description: "LinkedIn positioning, Mind Nutrients, and peer referrals.",
    },
    {
      id: "startup" as NavigatorGoal,
      label: "Entrepreneurship & ventures",
      description: "Blueprint Syndicate co-creation and startup check-ins.",
    },
    {
      id: "projects" as NavigatorGoal,
      label: "Live projects & execution",
      description: "Applied field audits, research, and team deliverables.",
    },
    {
      id: "community" as NavigatorGoal,
      label: "Community & global dialogue",
      description: "Connect Circles, wellbeing, and cross-border cohorts.",
    },
    {
      id: "leadership" as NavigatorGoal,
      label: "Leadership & social impact",
      description: "Campus chapters, peer mentoring, and volunteering drives.",
    },
    {
      id: "brand-partnership" as NavigatorGoal,
      label: "Brand & campus partnerships",
      description: "Youth insights, audits, activations, and talent outreach.",
    },
  ],
  styles: [
    {
      id: "drop-in" as EngagementStyle,
      label: "Light & flexible entry",
      description:
        "Start with approachable circles, weekend sessions, or networking meetups.",
    },
    {
      id: "structured" as EngagementStyle,
      label: "Structured cohorts & forums",
      description:
        "Join guided debates, small-group teach-backs, or campus chapters.",
    },
    {
      id: "hands-on" as EngagementStyle,
      label: "Applied projects & co-creation",
      description:
        "Collaborate directly on live audits, venture blueprints, or outreach drives.",
    },
  ],
};

const GOAL_LABELS: Record<NavigatorGoal, string> = {
  speaking: "public speaking and fluency",
  career: "career growth and personal branding",
  startup: "entrepreneurship and venture building",
  projects: "applied live projects and execution",
  community: "community connection and global dialogue",
  leadership: "leadership and social impact",
  "brand-partnership": "brand, audit, and campus partnerships",
};

const PROFILE_LABELS: Record<NavigatorProfile, string> = {
  student: "students",
  professional: "young professionals",
  founder: "founders and builders",
  college: "colleges and campus leaders",
  company: "corporate and brand partners",
};

/**
 * Deterministic rule-based matching engine (no AI API required).
 * Uses only verified audience, goal, and engagement-format tags —
 * no unverified weekly hour assumptions.
 */
export function getRecommendations(
  profile: NavigatorProfile,
  goal: NavigatorGoal,
  style: EngagementStyle
): NavigatorRecommendation[] {
  const scored = INITIATIVES.map((initiative) => {
    let score = 0;
    const reasons: string[] = [];

    if (initiative.audience.includes(profile)) {
      score += 5;
      reasons.push(`Built for ${PROFILE_LABELS[profile]}`);
    }

    if (initiative.goals.includes(goal)) {
      score += 6;
      reasons.push(`Directly supports ${GOAL_LABELS[goal]}`);
    }

    if (initiative.engagementStyle === style) {
      score += 3;
      reasons.push(`Matches your preferred format (${initiative.format})`);
    } else if (
      (style === "structured" && initiative.engagementStyle === "drop-in") ||
      (style === "hands-on" && initiative.engagementStyle === "structured")
    ) {
      score += 1;
    }

    if (initiative.highlight) {
      score += 0.5;
    }

    if (reasons.length === 0) {
      reasons.push("Foundational initiative inside the InteractUp ecosystem");
    }

    return {
      initiative,
      score,
      reasons,
    };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
}
