import { INITIATIVES } from "@/data/initiatives";
import {
  NavigatorAvailability,
  NavigatorGoal,
  NavigatorProfile,
  NavigatorRecommendation,
} from "@/types";

export const NAVIGATOR_OPTIONS = {
  profiles: [
    {
      id: "student" as NavigatorProfile,
      label: "Student",
      description: "Currently studying and looking to build skills, confidence, or project proof.",
    },
    {
      id: "professional" as NavigatorProfile,
      label: "Young Professional",
      description: "Working or transitioning early in your career and expanding your network.",
    },
    {
      id: "founder" as NavigatorProfile,
      label: "Founder / Builder",
      description: "Exploring a startup idea, building products, or sharpening a pitch.",
    },
    {
      id: "college" as NavigatorProfile,
      label: "Campus Leader / College",
      description: "Bringing speaking, competitions, or live projects to your campus.",
    },
  ],
  goals: [
    {
      id: "speaking" as NavigatorGoal,
      label: "Public speaking & fluency",
      description: "Speak clearly in interviews, debates, and on stage.",
    },
    {
      id: "career" as NavigatorGoal,
      label: "Career & personal brand",
      description: "Build industry perspective and a credible LinkedIn presence.",
    },
    {
      id: "startup" as NavigatorGoal,
      label: "Entrepreneurship & ventures",
      description: "Turn ideas into structured blueprints and pitch with confidence.",
    },
    {
      id: "projects" as NavigatorGoal,
      label: "Live projects & execution",
      description: "Work on audits, research, and real-world team deliverables.",
    },
    {
      id: "community" as NavigatorGoal,
      label: "Meaningful community",
      description: "Find supportive peers, wellbeing circles, or global dialogue.",
    },
    {
      id: "leadership" as NavigatorGoal,
      label: "Leadership & impact",
      description: "Coordinate campus initiatives, drives, or peer learning groups.",
    },
  ],
  availability: [
    {
      id: "low" as NavigatorAvailability,
      label: "1–2 hours / week",
      description: "Lightweight sessions or weekend habits.",
    },
    {
      id: "medium" as NavigatorAvailability,
      label: "3–5 hours / week",
      description: "Regular cohorts, debates, or campus activities.",
    },
    {
      id: "high" as NavigatorAvailability,
      label: "6+ hours / week",
      description: "Deep project sprints, audits, or startup execution.",
    },
  ],
};

/**
 * Deterministic rule-based matching engine (no AI API required).
 */
export function getRecommendations(
  profile: NavigatorProfile,
  goal: NavigatorGoal,
  availability: NavigatorAvailability
): NavigatorRecommendation[] {
  const scored = INITIATIVES.map((initiative) => {
    let score = 0;
    const reasons: string[] = [];

    if (initiative.audience.includes(profile)) {
      score += 4;
      reasons.push(`designed for ${profile === "college" ? "campus leaders" : `${profile}s`}`);
    }

    if (initiative.goals.includes(goal)) {
      score += 5;
      reasons.push(`aligned with ${goal} growth`);
    }

    if (initiative.commitment === availability) {
      score += 3;
      reasons.push(`fits your weekly commitment`);
    } else if (
      (availability === "medium" && initiative.commitment === "low") ||
      (availability === "high" && initiative.commitment === "medium")
    ) {
      score += 1;
      reasons.push(`manageable alongside your schedule`);
    }

    if (initiative.highlight) {
      score += 0.5;
    }

    const reasonText =
      reasons.length > 0
        ? `Recommended because it is ${reasons.slice(0, 2).join(" and ")}.`
        : "A strong foundational option across the InteractUp ecosystem.";

    return {
      initiative,
      score,
      reason: reasonText,
    };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
