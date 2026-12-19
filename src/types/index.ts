export type Audience =
  | "student"
  | "professional"
  | "founder"
  | "college"
  | "company";

export type InitiativeCategory =
  | "Soft Skills & Leadership"
  | "Careers & Professional Development"
  | "Entrepreneurship & Execution"
  | "Community, Wellbeing & Global";

export type EngagementStyle = "drop-in" | "structured" | "hands-on";

export interface Initiative {
  id: string;
  slug: string;
  title: string;
  shortTagline: string;
  category: InitiativeCategory;
  description: string;
  audience: Audience[];
  benefits: string[];
  format: string;
  engagementStyle: EngagementStyle;
  goals: NavigatorGoal[];
  officialUrl?: string;
  highlight?: boolean;
}

export type OpportunityCategory =
  | "Competitions"
  | "Internships"
  | "Live projects"
  | "Workshops"
  | "Volunteering"
  | "Entrepreneurship";

export type OpportunityStatus = "active" | "upcoming" | "completed";

export interface Opportunity {
  id: string;
  title: string;
  type: OpportunityCategory;
  description: string;
  audience: Audience[];
  eligibility: string;
  status: OpportunityStatus;
  dateNote?: string;
  initiativeSlug?: string;
  applicationUrl?: string;
  ctaLabel?: string;
  sourceLabel: string;
  sourceUrl?: string;
}

export interface AudiencePathway {
  id: Audience;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  ctaLabel: string;
  highlights: string[];
  featuredSlugs: string[];
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export type NavigatorProfile =
  | "student"
  | "professional"
  | "founder"
  | "college"
  | "company";

export type NavigatorGoal =
  | "speaking"
  | "career"
  | "startup"
  | "projects"
  | "community"
  | "leadership"
  | "brand-partnership";

export interface NavigatorRecommendation {
  initiative: Initiative;
  score: number;
  reasons: string[];
}
