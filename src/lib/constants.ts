export const OFFICIAL_LINKS = {
  website: "https://interactup.in",
  speakerBooth: "https://interactup.in/booth",
  whatsappCommunity: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappLabel: "Join Official Community",
  instagram: "https://www.instagram.com/interactup.in/",
  linkedin: "https://www.linkedin.com/company/interactup/",
  startupPitchForm: "https://forms.gle/HYiU5XBBmQqhFTzx6",
  mindNutrientsForm: "https://forms.gle/HPDf9FKAobU9k91t7",
} as const;

export const SITE_META = {
  name: "InteractUp Nexus",
  tagline: "Youth opportunity, leadership, and collaboration platform",
  description:
    "Connect students, young professionals, founders, colleges, and corporate partners through InteractUp's 13 specialized ecosystems.",
  disclaimer:
    "Community metrics reflect figures reported on InteractUp's official channels and are not independently audited.",
  contactDisclaimer:
    "InteractUp coordinates onboarding and enquiries primarily via its official website and public WhatsApp community. Direct email addresses should be confirmed with the organizers.",
  roundNote:
    "Public-facing platform. Member management and master-admin portals remain separate authenticated systems.",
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
  company: "Corporate & Brand Partners",
};
