"use client";

import { useState } from "react";
import { AlertCircle, ArrowUpRight, Check, ChevronDown, Copy, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { formatEnquiryBrief, validateEnquiryPayload } from "@/lib/enquiry";

export function CorporateEnquiryForm() {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [collabType, setCollabType] = useState("Mystery / Field Audits");
  const [scope, setScope] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deliveryNotice, setDeliveryNotice] = useState<{
    tone: "sent" | "unconfigured";
    text: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setDeliveryNotice(null);
    setBrief(null);
    setCopied(false);

    const validated = validateEnquiryPayload({
      type: "corporate",
      company,
      contactName,
      email,
      collaborationType: collabType,
      scope,
      website,
    });

    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setBrief(formatEnquiryBrief(validated.data));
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
            "Your partnership enquiry has been delivered to InteractUp's authorised intake destination.",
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
    if (!brief) return;
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const inputCls =
    "h-12 w-full rounded-md border border-[#C9C3B6] bg-[#F8F6F1] px-3.5 text-sm text-[#1C1E1C] focus:border-[#1A3C34] focus:bg-white focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#E2DDD3] bg-white p-6 sm:p-8"
    >
      <div className="mb-6 rounded-md border border-[#1A3C34]/25 bg-[#EAF0EC] p-4 text-xs leading-relaxed text-[#1A3C34]">
        <strong className="font-semibold">Submission status:</strong>{" "}
        Direct delivery activates automatically once an authorised destination is
        configured server-side. Until then, submitting validates your brief so
        you can copy and share it via InteractUp&apos;s official channels.
      </div>

      {/* Hidden honeypot input for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="corp-website">Leave this field empty</label>
        <input
          id="corp-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="corp-org" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Company / organisation <span className="text-red-600">*</span>
          </label>
          <input id="corp-org" type="text" required value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Organisation name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="corp-name" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Contact person <span className="text-red-600">*</span>
          </label>
          <input id="corp-name" type="text" required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Your full name & role" className={inputCls} />
        </div>
        <div>
          <label htmlFor="corp-email" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Work email <span className="text-red-600">*</span>
          </label>
          <input id="corp-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="corp-type" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Collaboration format
          </label>
          <div className="relative">
            <select id="corp-type" value={collabType} onChange={(e) => setCollabType(e.target.value)} className="nexus-select rounded-md border border-[#C9C3B6] bg-[#F8F6F1] text-sm font-medium text-[#1C1E1C] focus:border-[#1A3C34] focus:bg-white focus:outline-none">
              <option>Mystery / Field Audits</option>
              <option>Fixed Asset / Stock Audits</option>
              <option>Consent-Based Youth Research</option>
              <option>Campus Activations &amp; Competitions</option>
              <option>Industry Talks / Workshops</option>
              <option>Sponsored Programme</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B56]" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="corp-scope" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
          Collaboration scope &amp; timeline <span className="text-red-600">*</span>
        </label>
        <textarea id="corp-scope" rows={4} required value={scope} onChange={(e) => setScope(e.target.value)} placeholder="Target cities, student profile, deliverables, or preferred timeline..." className="w-full rounded-md border border-[#C9C3B6] bg-[#F8F6F1] p-3.5 text-sm text-[#1C1E1C] focus:border-[#1A3C34] focus:bg-white focus:outline-none" />
      </div>

      {error && (
        <div role="alert" className="mt-4 flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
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
          {submitting ? "Checking delivery..." : "Prepare Partnership Brief"}
        </Button>
        <Button href={OFFICIAL_LINKS.linkedin} external variant="secondary" size="lg">
          InteractUp on LinkedIn
          <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      {deliveryNotice && (
        <div
          role="status"
          className={
            deliveryNotice.tone === "sent"
              ? "mt-5 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-relaxed text-emerald-900"
              : "mt-5 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-950"
          }
        >
          {deliveryNotice.text}
        </div>
      )}

      {brief && (
        <div className="mt-6 rounded-md border border-[#E2DDD3] bg-[#F8F6F1] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A3C34]">
              Corporate Brief Ready
            </span>
            <button type="button" onClick={handleCopy} className="inline-flex items-center gap-1.5 rounded border border-[#C9C3B6] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A3C34] hover:border-[#1A3C34]">
              {copied ? <><Check className="h-3.5 w-3.5 text-emerald-600" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy brief</>}
            </button>
          </div>
          <pre className="mt-3 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-[#1C1E1C]">
            {brief}
          </pre>
        </div>
      )}
    </form>
  );
}
