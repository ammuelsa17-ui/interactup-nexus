"use client";

import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Loader2,
} from "lucide-react";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { formatEnquiryBrief, validateEnquiryPayload } from "@/lib/enquiry";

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
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deliveryNotice, setDeliveryNotice] = useState<{
    tone: "sent" | "unconfigured";
    text: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handlePrepareBrief(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setDeliveryNotice(null);
    setPreparedBrief(null);
    setCopied(false);

    const validated = validateEnquiryPayload({
      type: "general",
      name,
      email,
      organization,
      enquiryType,
      message,
      website,
    });

    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setPreparedBrief(formatEnquiryBrief(validated.data));
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated.data),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; configured?: boolean; message?: string; error?: string }
        | null;

      if (response.ok && result?.ok) {
        setDeliveryNotice({
          tone: "sent",
          text:
            result.message ||
            "Your enquiry has been delivered to InteractUp's authorised intake destination.",
        });
      } else {
        setDeliveryNotice({
          tone: "unconfigured",
          text:
            result?.message ||
            result?.error ||
            "Direct enquiry delivery is not yet connected to an authorised InteractUp destination. Copy the structured brief below to share via official channels.",
        });
      }
    } catch {
      setDeliveryNotice({
        tone: "unconfigured",
        text:
          "Could not reach the submission endpoint right now. Your structured brief is ready below to copy and share via official channels.",
      });
    } finally {
      setSubmitting(false);
    }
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
      className="rounded-[24px] border border-[#E2DDD3] bg-white p-6 sm:p-8"
    >
      <div className="mb-6 rounded-[14px] border border-[#1A3C34]/25 bg-[#1A3C34]/[0.06] p-4 text-xs leading-relaxed text-[#1A3C34]">
        <strong className="font-semibold">Submission status:</strong> Direct
        delivery activates automatically once an authorised destination is
        configured server-side. Until then, submitting validates your details
        and formats a copyable brief for InteractUp&apos;s official WhatsApp
        community or interactup.in.
      </div>

      {/* Hidden honeypot input for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 block text-sm font-medium text-[#1A3C34]"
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
            className="h-12 w-full rounded-[12px] border border-[#E2DDD3] bg-[#F8F6F1] px-4 text-sm text-[#1A3C34] focus:border-[#1A3C34] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-1.5 block text-sm font-medium text-[#1A3C34]"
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
            className="h-12 w-full rounded-[12px] border border-[#E2DDD3] bg-[#F8F6F1] px-4 text-sm text-[#1A3C34] focus:border-[#1A3C34] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-org"
            className="mb-1.5 block text-sm font-medium text-[#1A3C34]"
          >
            College or company
          </label>
          <input
            id="enquiry-org"
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Optional"
            className="h-12 w-full rounded-[12px] border border-[#E2DDD3] bg-[#F8F6F1] px-4 text-sm text-[#1A3C34] focus:border-[#1A3C34] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="mb-1.5 block text-sm font-medium text-[#1A3C34]"
          >
            Enquiry type
          </label>
          <div className="relative">
            <select
              id="enquiry-type"
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
              className="nexus-select rounded-[12px] border border-[#E2DDD3] bg-[#F8F6F1] text-sm font-medium text-[#1A3C34] focus:border-[#1A3C34] focus:bg-white focus:outline-none"
            >
              <option>College Partnership</option>
              <option>Corporate Collaboration</option>
              <option>Student / Community</option>
              <option>Founder / Startup</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B56]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-sm font-medium text-[#1A3C34]"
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
          className="w-full rounded-[12px] border border-[#E2DDD3] bg-[#F8F6F1] p-4 text-sm text-[#1A3C34] focus:border-[#1A3C34] focus:bg-white focus:outline-none"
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
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <FileText className="h-4 w-4" />
          )}
          {submitting ? "Checking delivery..." : "Prepare Enquiry Brief"}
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

      {deliveryNotice && (
        <div
          role="status"
          className={
            deliveryNotice.tone === "sent"
              ? "mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-relaxed text-emerald-900"
              : "mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950"
          }
        >
          {deliveryNotice.text}
        </div>
      )}

      {preparedBrief && (
        <div className="mt-6 rounded-[16px] border border-[#E2DDD3] bg-[#F8F6F1] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#1A3C34]">
              Ready to copy &amp; share
            </p>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD3] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A3C34] transition-colors hover:border-[#1A3C34]"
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
          <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#1A3C34]">
            {preparedBrief}
          </pre>
          <p className="mt-3 text-xs text-[#525B56]">
            Share this brief via the{" "}
            <a
              href={OFFICIAL_LINKS.whatsappCommunity}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1A3C34] underline"
            >
              Official WhatsApp Community
            </a>{" "}
            or{" "}
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1A3C34] underline"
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
