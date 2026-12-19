import { FAQItem, ImpactMetric } from "@/types";

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "metric-members",
    value: 6000,
    suffix: "+",
    label: "Community members",
    note: "Organization-reported figure",
  },
  {
    id: "metric-campuses",
    value: 45,
    suffix: "+",
    label: "Campus reach",
    note: "Organization-reported figure",
  },
  {
    id: "metric-showcases",
    value: 120,
    suffix: "+",
    label: "Speaking & debate showcases",
    note: "Organization-reported figure",
  },
  {
    id: "metric-ecosystems",
    value: 13,
    suffix: "+",
    label: "Specialized ecosystems",
    note: "Core initiatives preserved",
  },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Choose your pathway",
    description:
      "Pick your role across students, young professionals, founders, colleges, or corporate and brand partners.",
  },
  {
    step: "02",
    title: "Match with initiatives",
    description:
      "Filter all 13 official ecosystems or run the 3-step Nexus Navigator to surface your top three matches with clear reasons.",
  },
  {
    step: "03",
    title: "Join official channels",
    description:
      "Enter directly via the public WhatsApp community, Speaker Booth (/booth), LinkedIn, or interactup.in — zero broken forms.",
  },
  {
    step: "04",
    title: "Build visible outcomes",
    description:
      "Practice speaking fluency, execute field audits, co-create startup blueprints, or launch campus initiatives alongside peers.",
  },
];

export const PARTNER_CAPABILITIES = [
  {
    id: "mystery-audits",
    title: "Mystery Audits",
    description:
      "Structured, discreet youth-led field evaluations capturing customer experience, compliance, and service consistency across locations.",
    tag: "Field Audit",
  },
  {
    id: "fixed-asset-audits",
    title: "Fixed Asset Audits",
    description:
      "Disciplined verification and tagging support for physical assets, organized through trained student teams and clear reporting templates.",
    tag: "Verification",
  },
  {
    id: "stock-audits",
    title: "Stock Audits",
    description:
      "Systematic inventory checks designed to help brands reconcile stock accuracy and flag discrepancies quickly.",
    tag: "Operations",
  },
  {
    id: "youth-research",
    title: "Youth Research",
    description:
      "First-hand surveys, focus discussions, and trend snapshots directly from college students and early-career audiences.",
    tag: "Insights",
  },
  {
    id: "campus-activations",
    title: "Campus Activations",
    description:
      "High-trust engagement campaigns, speaking challenges, and product discovery experiences hosted inside campus networks.",
    tag: "Reach",
  },
  {
    id: "brand-collaborations",
    title: "Brand Collaborations",
    description:
      "Co-designed competitions, workshops, and live project sprints that align brand goals with genuine student skill building.",
    tag: "Partnership",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-what-is",
    question: "What is InteractUp Nexus?",
    answer:
      "InteractUp Nexus is a unified public-facing digital experience organizing InteractUp's 13 specialized ecosystems for students, young professionals, founders, colleges, and corporate partners.",
    category: "General",
  },
  {
    id: "faq-join",
    question: "How do I join InteractUp's public community?",
    answer:
      "Use the Join Official Community button in the header, hero, or footer to open InteractUp's official public WhatsApp community invite, or try the 30-second Speaker Booth directly at interactup.in/booth.",
    category: "Community",
  },
  {
    id: "faq-member-portal",
    question: "Is the internal member login or admin portal included here?",
    answer:
      "No. InteractUp Nexus focuses strictly on public discovery, audience journeys, and partnership clarity. Member management and master-admin systems remain separate authenticated applications.",
    category: "Platform",
  },
  {
    id: "faq-metrics",
    question: "Are the 6,000+ members and 45+ campus figures independently verified?",
    answer:
      "Those figures come from InteractUp's official public website and are clearly labeled as organization-reported metrics rather than independently audited statistics.",
    category: "Transparency",
  },
  {
    id: "faq-colleges",
    question: "How do colleges and corporate brands start a partnership enquiry?",
    answer:
      "Visit the Colleges or Partners page to review collaboration tracks, then use the Contact enquiry composer to copy a structured brief and share it via InteractUp's official website or public WhatsApp community.",
    category: "Partnerships",
  },
  {
    id: "faq-booth",
    question: "Where do I access the 30-second Speaker Booth?",
    answer:
      "Rather than rebuilding the existing tool unnecessarily, InteractUp Nexus links directly to the official Speaker Booth at interactup.in/booth.",
    category: "Tools",
  },
];
