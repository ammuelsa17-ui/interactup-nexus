import { NextResponse } from "next/server";
import { formatEnquiryBrief, validateEnquiryPayload } from "@/lib/enquiry";

function getAuthorizedWebhookUrl(): string | null {
  const raw = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export async function GET() {
  const configured = Boolean(getAuthorizedWebhookUrl());
  return NextResponse.json({
    configured,
    mode: configured ? "webhook" : "brief-only",
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, configured: Boolean(getAuthorizedWebhookUrl()), error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = validateEnquiryPayload(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { ok: false, configured: Boolean(getAuthorizedWebhookUrl()), error: parsed.error },
      { status: 400 }
    );
  }

  // Honeypot triggered — return neutral rejection without forwarding.
  if (parsed.data.website) {
    return NextResponse.json(
      { ok: false, configured: Boolean(getAuthorizedWebhookUrl()), error: "Submission rejected." },
      { status: 400 }
    );
  }

  const webhookUrl = getAuthorizedWebhookUrl();
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Direct enquiry delivery is not yet configured with an authorised InteractUp destination. Your structured brief is ready to copy and share via official channels.",
      },
      { status: 503 }
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const secret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();
  if (secret) {
    headers.Authorization = `Bearer ${secret}`;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        source: "interactup-public-website",
        submittedAt: new Date().toISOString(),
        type: parsed.data.type,
        data: {
          ...parsed.data,
          website: undefined,
        },
        formattedBrief: formatEnquiryBrief(parsed.data),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "The authorised enquiry destination did not accept this submission. Please copy the structured brief below and share it via InteractUp's official channels.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      configured: true,
      message: "Your enquiry has been forwarded to InteractUp's authorised intake destination.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message:
          "Could not reach the authorised enquiry destination right now. Please copy the structured brief below and share it via InteractUp's official channels.",
      },
      { status: 502 }
    );
  }
}
