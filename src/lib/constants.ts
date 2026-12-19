export const OFFICIAL_LINKS = {
  website: "https://interactup.in",
  speakerBooth: "https://interactup.in/booth",
  whatsappLabel: "Official WhatsApp Channel",
  instagram: "https://www.instagram.com/interactup.in/",
  linkedin: "https://www.linkedin.com/company/interactup/",
  contactEmail: "hello@interactup.in",
} as const;

export const SITE_META = {
  name: "InteractUp Nexus",
  tagline: "Youth opportunity, leadership, and collaboration platform",
  description:
    "Connect students, young professionals, colleges, corporate partners, and founders through InteractUp's 13 specialized ecosystems.",
  disclaimer:
    "Community metrics reflect figures reported on InteractUp's official channels and are not independently audited.",
  roundNote:
    "Public-facing Round 1 prototype. Member management and master-admin portals remain separate authenticated systems.",
} as const;

export const INITIATIVE_CATEGORIES = [
  "Soft Skills & Leadership",
  "Careers & Professional Development",
  "Entrepreneurship & Execution",
  "Community, Wellbeing & Global",
] as const;

export const OPPORTUNITY_TYPES = [
  "Competitions",
  "Internships",
  "Live projects",
  "Workshops",
  "Volunteering",
  "Entrepreneurship",
] as const;

export const AUDIENCE_LABELS: Record<string, string> = {
  student: "Students",
  professional: "Professionals",
  founder: "Founders",
  college: "Colleges",
  company: "Companies",
};
