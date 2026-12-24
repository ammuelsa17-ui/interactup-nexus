export type EnquiryKind = "college" | "corporate" | "general";

export interface CollegeEnquiryInput {
  type: "college";
  institution: string;
  institutionType: string;
  location: string;
  contactName: string;
  email: string;
  phone?: string;
  interests: string[];
  message?: string;
  /** Hidden honeypot field — must stay empty */
  website?: string;
}

export interface CorporateEnquiryInput {
  type: "corporate";
  company: string;
  contactName: string;
  email: string;
  collaborationType: string;
  scope: string;
  /** Hidden honeypot field — must stay empty */
  website?: string;
}

export interface GeneralEnquiryInput {
  type: "general";
  name: string;
  email: string;
  organization?: string;
  enquiryType: string;
  message: string;
  /** Hidden honeypot field — must stay empty */
  website?: string;
}

export type EnquiryPayload =
  | CollegeEnquiryInput
  | CorporateEnquiryInput
  | GeneralEnquiryInput;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function validateEnquiryPayload(
  raw: unknown
): { ok: true; data: EnquiryPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid enquiry payload." };
  }

  const obj = raw as Record<string, unknown>;
  const type = obj.type;
  const website = clean(obj.website, 200);

  if (type === "college") {
    const institution = clean(obj.institution, 200);
    const institutionType = clean(obj.institutionType, 120) || "University / Autonomous College";
    const location = clean(obj.location, 160);
    const contactName = clean(obj.contactName, 140);
    const email = clean(obj.email, 200);
    const phone = clean(obj.phone, 40);
    const interests = Array.isArray(obj.interests)
      ? obj.interests
          .filter((item): item is string => typeof item === "string")
          .map((item) => item.trim().slice(0, 100))
          .filter(Boolean)
          .slice(0, 12)
      : [];
    const message = clean(obj.message, 3000);

    if (!institution || !location || !contactName || !email) {
      return {
        ok: false,
        error: "Please complete institution name, location, contact name, and official email.",
      };
    }
    if (!EMAIL_RE.test(email)) {
      return { ok: false, error: "Please enter a valid official email address." };
    }

    return {
      ok: true,
      data: {
        type: "college",
        institution,
        institutionType,
        location,
        contactName,
        email,
        phone,
        interests,
        message,
        website,
      },
    };
  }

  if (type === "corporate") {
    const company = clean(obj.company, 200);
    const contactName = clean(obj.contactName, 140);
    const email = clean(obj.email, 200);
    const collaborationType = clean(obj.collaborationType, 120) || "Mystery / Field Audits";
    const scope = clean(obj.scope, 3000);

    if (!company || !contactName || !email || !scope) {
      return {
        ok: false,
        error: "Please complete organisation name, contact name, work email, and collaboration scope.",
      };
    }
    if (!EMAIL_RE.test(email)) {
      return { ok: false, error: "Please enter a valid work email address." };
    }

    return {
      ok: true,
      data: {
        type: "corporate",
        company,
        contactName,
        email,
        collaborationType,
        scope,
        website,
      },
    };
  }

  if (type === "general") {
    const name = clean(obj.name, 140);
    const email = clean(obj.email, 200);
    const organization = clean(obj.organization, 200);
    const enquiryType = clean(obj.enquiryType, 120) || "College Partnership";
    const message = clean(obj.message, 3000);

    if (!name || !email || !message) {
      return {
        ok: false,
        error: "Please fill in your name, email address, and message before continuing.",
      };
    }
    if (!EMAIL_RE.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }

    return {
      ok: true,
      data: {
        type: "general",
        name,
        email,
        organization,
        enquiryType,
        message,
        website,
      },
    };
  }

  return { ok: false, error: "Unsupported enquiry type." };
}

export function formatEnquiryBrief(data: EnquiryPayload): string {
  if (data.type === "college") {
    return [
      "InteractUp — College / University Partnership Enquiry",
      `Institution: ${data.institution} (${data.institutionType})`,
      `Location: ${data.location}`,
      `Contact Person: ${data.contactName}`,
      `Official Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Areas of Interest: ${data.interests.join(", ") || "General institutional enquiry"}`,
      "",
      "Message:",
      data.message || "Requesting an institutional discussion.",
    ].join("\n");
  }

  if (data.type === "corporate") {
    return [
      "InteractUp — Corporate / Brand Partnership Enquiry",
      `Organisation: ${data.company}`,
      `Contact Person: ${data.contactName}`,
      `Work Email: ${data.email}`,
      `Collaboration Format: ${data.collaborationType}`,
      "",
      "Project Scope & Timeline:",
      data.scope,
    ].join("\n");
  }

  return [
    `InteractUp Enquiry — ${data.enquiryType}`,
    `Name: ${data.name}`,
    `Reply Email: ${data.email}`,
    `Organization / Campus: ${data.organization || "Not specified"}`,
    "",
    "Message:",
    data.message,
  ].join("\n");
}
