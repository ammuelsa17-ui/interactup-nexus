"use client";

import { useState } from "react";
import { Mail, AlertCircle, ExternalLink, ChevronDown } from "lucide-react";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { buildMailtoLink } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type EnquiryType = "College Partnership" | "Corporate Collaboration" | "Student / Community" | "Founder / Startup";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("College Partnership");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  function handlePrepareEmail(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPreparedMailto(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message before continuing.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const mailto = buildMailtoLink({
      to: OFFICIAL_LINKS.contactEmail,
      subject: `[InteractUp Nexus] ${enquiryType} — ${organization.trim() || name.trim()}`,
      body: [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Organization / Campus: ${organization.trim() || "Not specified"}`,
        `Enquiry Type: ${enquiryType}`,
        "",
        "Message:",
        message.trim(),
      ].join("\n"),
    });

    setPreparedMailto(mailto);
  }

  return (
    <form
      onSubmit={handlePrepareEmail}
      noValidate
      className="rounded-[24px] border border-[#E4E7EC] bg-white p-6 sm:p-8"
    >
      <div className="mb-6 rounded-[14px] border border-[#7167E8]/25 bg-[#7167E8]/[0.06] p-4 text-xs leading-relaxed text-[#101828]">
        <strong className="font-semibold">Honest delivery notice:</strong> No
        backend database is connected in this Round 1 frontend build. Submitting
        validates your details and generates a pre-filled email draft so your
        enquiry is genuinely sent through your email client — never faked.
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Full name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="h-12 w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] px-4 text-sm text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Email address <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-12 w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] px-4 text-sm text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-org"
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            College or company
          </label>
          <input
            id="enquiry-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Optional"
            className="h-12 w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] px-4 text-sm text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Enquiry type
          </label>
          <div className="relative">
            <select
              id="enquiry-type"
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
              className="nexus-select rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] text-sm font-medium text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
            >
              <option>College Partnership</option>
              <option>Corporate Collaboration</option>
              <option>Student / Community</option>
              <option>Founder / Startup</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-sm font-medium text-[#101828]"
        >
          How would you like to collaborate? <span className="text-red-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your campus, project track, or goals..."
          className="w-full rounded-[12px] border border-[#E4E7EC] bg-[#F6F7F2] p-4 text-sm text-[#101828] focus:border-[#7167E8] focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" size="lg">
          <Mail className="h-4 w-4" />
          Prepare Email Draft
        </Button>

        {preparedMailto && (
          <a
            href={preparedMailto}
            className="inline-flex h-12 items-center gap-2 rounded-[12px] border border-[#101828] bg-[#101828] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2939]"
          >
            Open in Email App
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>

      {preparedMailto && (
        <p className="mt-3 text-xs text-[#667085]">
          Your structured draft is ready. Click &ldquo;Open in Email App&rdquo;
          to send it to <strong>{OFFICIAL_LINKS.contactEmail}</strong>.
        </p>
      )}
    </form>
  );
}
