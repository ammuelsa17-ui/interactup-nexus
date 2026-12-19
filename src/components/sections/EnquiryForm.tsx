"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  FileText,
} from "lucide-react";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

type EnquiryType =
  | "College Partnership"
  | "Corporate Collaboration"
  | "Student / Community"
  | "Founder / Startup";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    "College Partnership"
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handlePrepareBrief(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPreparedBrief(null);
    setCopied(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(
        "Please fill in your name, email address, and message before continuing."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const brief = [
      `InteractUp Nexus Enquiry — ${enquiryType}`,
      `Name: ${name.trim()}`,
      `Reply Email: ${email.trim()}`,
      `Organization / Campus: ${organization.trim() || "Not specified"}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n");

    setPreparedBrief(brief);
  }

  async function handleCopy() {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      onSubmit={handlePrepareBrief}
      noValidate
      className="rounded-[24px] border border-[#E4E7EC] bg-white p-6 sm:p-8"
    >
      <div className="mb-6 rounded-[14px] border border-[#7167E8]/25 bg-[#7167E8]/[0.06] p-4 text-xs leading-relaxed text-[#101828]">
        <strong className="font-semibold">Honest delivery notice:</strong> No
        backend database or unverified email address is connected in this
        public build. Submitting validates your details and formats a copyable
        enquiry brief you can share directly through InteractUp&apos;s official
        WhatsApp community or interactup.in.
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
            Your reply email <span className="text-red-600">*</span>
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
          How would you like to collaborate?{" "}
          <span className="text-red-600">*</span>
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
          <FileText className="h-4 w-4" />
          Prepare Enquiry Brief
        </Button>

        <Button
          href={OFFICIAL_LINKS.whatsappCommunity}
          external
          variant="dark"
          size="lg"
        >
          Join Official Community
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      {preparedBrief && (
        <div className="mt-6 rounded-[16px] border border-[#E4E7EC] bg-[#F6F7F2] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7167E8]">
              Ready to copy &amp; share
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-white px-3 py-1.5 text-xs font-semibold text-[#101828] transition-colors hover:border-[#101828]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy brief
                </>
              )}
            </button>
          </div>
          <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#101828]">
            {preparedBrief}
          </pre>
          <p className="mt-3 text-xs text-[#667085]">
            Share this brief via the{" "}
            <a
              href={OFFICIAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#101828] underline"
            >
              Official WhatsApp Community
            </a>{" "}
            or{" "}
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#101828] underline"
            >
              interactup.in
            </a>
            . Confirm any direct email address with the organizers before
            sending email.
          </p>
        </div>
      )}
    </form>
  );
}
