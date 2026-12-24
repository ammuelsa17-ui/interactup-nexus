"use client";

import { useState } from "react";
import { AlertCircle, ArrowUpRight, Check, ChevronDown, Copy, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OFFICIAL_LINKS } from "@/lib/constants";
import { formatEnquiryBrief, validateEnquiryPayload } from "@/lib/enquiry";

const INTEREST_OPTIONS = [
  "Campus Chapter Setup",
  "Debate & Speaking Showcases",
  "University Immersion Programme",
  "Live Projects & Audits",
  "Career Readiness Workshops",
  "Inter-College Collaborations",
] as const;

export function CollegeEnquiryForm() {
  const [institution, setInstitution] = useState("");
  const [instType, setInstType] = useState("University / Autonomous College");
  const [location, setLocation] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interests, setInterests] = useState<string[]>(["Campus Chapter Setup"]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deliveryNotice, setDeliveryNotice] = useState<{
    tone: "sent" | "unconfigured";
    text: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [brief, setBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function toggleInterest(item: string) {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setDeliveryNotice(null);
    setBrief(null);
    setCopied(false);

    const validated = validateEnquiryPayload({
      type: "college",
      institution,
      institutionType: instType,
      location,
      contactName,
      email,
      phone,
      interests,
      message,
      website,
    });

    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    const formatted = formatEnquiryBrief(validated.data);
    setBrief(formatted);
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
            "Your institutional enquiry has been delivered to InteractUp's authorised intake destination.",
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
        configured server-side. Until then, submitting validates your inputs and
        prepares a copyable institutional brief for InteractUp&apos;s official
        channels.
      </div>

      {/* Hidden honeypot input for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="col-website">Leave this field empty</label>
        <input
          id="col-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="col-inst" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Institution name <span className="text-red-600">*</span>
          </label>
          <input id="col-inst" type="text" required value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="College or university name" className={inputCls} />
        </div>

        <div>
          <label htmlFor="col-type" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Institution type
          </label>
          <div className="relative">
            <select id="col-type" value={instType} onChange={(e) => setInstType(e.target.value)} className="nexus-select rounded-md border border-[#C9C3B6] bg-[#F8F6F1] text-sm font-medium text-[#1C1E1C] focus:border-[#1A3C34] focus:bg-white focus:outline-none">
              <option>University / Autonomous College</option>
              <option>Affiliated College</option>
              <option>Management / Business School</option>
              <option>Engineering / Tech Institute</option>
              <option>Law / Liberal Arts College</option>
              <option>Other Institution</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525B56]" aria-hidden="true" />
          </div>
        </div>

        <div>
          <label htmlFor="col-loc" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            City &amp; state <span className="text-red-600">*</span>
          </label>
          <input id="col-loc" type="text" required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., Bengaluru, Karnataka" className={inputCls} />
        </div>

        <div>
          <label htmlFor="col-person" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Contact person&apos;s name <span className="text-red-600">*</span>
          </label>
          <input id="col-person" type="text" required value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Dean, faculty coordinator, or council lead" className={inputCls} />
        </div>

        <div>
          <label htmlFor="col-email" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Official email <span className="text-red-600">*</span>
          </label>
          <input id="col-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@institution.edu.in" className={inputCls} />
        </div>

        <div>
          <label htmlFor="col-phone" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
            Phone number
          </label>
          <input id="col-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Optional contact number" className={inputCls} />
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium text-[#1A3C34]">
          Areas of interest
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {INTEREST_OPTIONS.map((item) => {
            const checked = interests.includes(item);
            return (
              <label
                key={item}
                className="flex cursor-pointer items-center gap-2.5 rounded-md border border-[#E2DDD3] bg-[#F8F6F1] px-3 py-2.5 text-xs font-medium text-[#1A3C34] hover:border-[#1A3C34]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleInterest(item)}
                  className="h-4 w-4 accent-[#1A3C34]"
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="col-msg" className="mb-1.5 block text-sm font-medium text-[#1A3C34]">
          Message &amp; academic calendar notes
        </label>
        <textarea
          id="col-msg"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Approximate student cohort size, preferred semester window, or objectives..."
          className="w-full rounded-md border border-[#C9C3B6] bg-[#F8F6F1] p-3.5 text-sm text-[#1C1E1C] focus:border-[#1A3C34] focus:bg-white focus:outline-none"
        />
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
          {submitting ? "Checking delivery..." : "Prepare Institutional Brief"}
        </Button>
        <Button href={OFFICIAL_LINKS.website} external variant="secondary" size="lg">
          Visit interactup.in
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
              Structured Institutional Brief Ready
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded border border-[#C9C3B6] bg-white px-3 py-1.5 text-xs font-semibold text-[#1A3C34] hover:border-[#1A3C34]"
            >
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
