import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  workEmail?: string;
  organizationName?: string;
  phone?: string;
  specialty?: string;
  supportNeeded?: string;
  message?: string;
  companyWebsite?: string; // honeypot
  formStartedAt?: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Honeypot spam trap
  if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: false, message: "Invalid submission." }, { status: 400 });
  }

  // Basic bot-timing check (< 1.5s submit)
  if (
    typeof body.formStartedAt === "number" &&
    Date.now() - body.formStartedAt < 1500
  ) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment before submitting." },
      { status: 429 }
    );
  }

  const errors: Record<string, string> = {};
  const name = (body.name ?? "").trim();
  const workEmail = (body.workEmail ?? "").trim();
  const organizationName = (body.organizationName ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const specialty = (body.specialty ?? "").trim();
  const supportNeeded = (body.supportNeeded ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) errors.name = "Enter your full name.";
  if (!EMAIL_REGEX.test(workEmail)) {
    errors.workEmail = "Enter a valid work email address.";
  }
  if (organizationName.length < 2) {
    errors.organizationName = "Enter your practice or agency name.";
  }
  if (!specialty) errors.specialty = "Select your organization type.";
  if (!supportNeeded) errors.supportNeeded = "Select the support you need.";
  if (message.length < 10) {
    errors.message =
      "Enter a brief business inquiry (minimum 10 characters, without patient details).";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, errors, message: "Please correct the highlighted fields." },
      { status: 400 }
    );
  }

  // Only report delivered if an actual webhook / CRM / mail transport is configured
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        notConfigured: true,
        message:
          "Automated form delivery is not connected yet. Please email hello@practicecrew.net directly so your inquiry reaches our team.",
      },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "practicecrew.net/contact/",
        submittedAt: new Date().toISOString(),
        name,
        workEmail,
        organizationName,
        phone: phone || undefined,
        specialty,
        supportNeeded,
        message,
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "We could not deliver your inquiry right now. Please email hello@practicecrew.net directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not deliver your inquiry right now. Please email hello@practicecrew.net directly.",
      },
      { status: 502 }
    );
  }
}
