export const OFFICIAL_LINKS = {
  website: "https://interactup.in",
  immersion: "https://interactup.in/immersion.html",
  speakerBooth: "https://interactup.in/booth",
  whatsappCommunity: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappLabel: "Join Official Community",
  instagram: "https://www.instagram.com/interactup/",
  linkedin: "https://www.linkedin.com/company/interactup/",
  startupPitchForm: "https://forms.gle/HYiU5XBBmQqhFTzx6",
  mindNutrientsForm: "https://forms.gle/HPDf9FKAobU9k91t7",
} as const;

/**
 * Official logo asset configuration.
 * Place the unaltered InteractUp logo at:
 *   public/logo/interactup-logo.svg (preferred) OR public/logo/interactup-logo.png
 * `npm run sync-assets` (and `dev`/`build`) auto-detects it into
 * `src/data/available-assets.json`. Set `src` below only if you want to
 * override the filename explicitly. Header and Footer preserve natural aspect
 * ratio with zero cropping, recolouring, or distortion.
 */
export const OFFICIAL_LOGO_CONFIG: {
  src: string | null;
  alt: string;
} = {
  src: null,
  alt: "InteractUp",
};

/**
 * Single source of truth for organization-reported impact figures.
 * Update values here after InteractUp leadership publishes canonical counts.
 * Never independently certify or invent numbers.
 */
export const REPORTED_FIGURES = {
  communityMembersNote:
    "Public InteractUp listings have previously cited differing membership counts; this figure is intentionally withheld until InteractUp leadership publishes one canonical count and definition.",
  campusReach: 45,
  campusReachNote:
    "Publicly stated on interactup.in; counting definition (campus outreach vs. formal signed MOUs) and reporting period await leadership confirmation.",
  speakingShowcases: 120,
  speakingShowcasesNote:
    "Publicly stated across InteractUp's overview; exact counting definition and reporting period await leadership confirmation.",
  specializedInitiatives: 13,
  specializedInitiativesNote:
    "All 13 named initiatives currently published by InteractUp are preserved and documented in this platform.",
  lastReviewed: "December 2026",
} as const;

export const SITE_META = {
  name: "InteractUp",
  tagline: "Building Confident Communicators. Developing Future Leaders.",
  description:
    "InteractUp connects students, colleges, young professionals, and organisations with structured communication, leadership, professional development, and applied learning initiatives.",
  disclaimer:
    "Published community figures are organization-reported on official InteractUp channels and are not independently audited.",
  contactDisclaimer:
    "InteractUp coordinates outreach primarily through its official website and public WhatsApp community. Direct institutional email addresses should be confirmed with InteractUp leadership.",
  roundNote:
    "Public-facing proposal showcase. Internal member portals and admin systems remain separate authenticated applications.",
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
