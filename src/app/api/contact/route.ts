import { NextResponse } from "next/server";

interface ContactPayload {
  fullName: string;
  email: string;
  institution: string;
  subject: string;
  message: string;
  consent: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(payload: Partial<ContactPayload>): string | null {
  if (!payload.fullName || payload.fullName.trim().length < 2) {
    return "Please enter your full name.";
  }
  if (!payload.email || !EMAIL_PATTERN.test(payload.email.trim())) {
    return "Please enter a valid email address.";
  }
  if (!payload.subject || payload.subject.trim().length < 3) {
    return "Please enter a short subject.";
  }
  if (!payload.message || payload.message.trim().length < 20) {
    return "Your message must be at least 20 characters.";
  }
  if (payload.consent !== true) {
    return "Consent is required before your inquiry can be sent.";
  }
  return null;
}

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: Partial<ContactPayload>;
  try {
    payload = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const validationError = validate(payload);
  if (validationError) {
    return NextResponse.json({ message: validationError }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Academic Portfolio <onboarding@resend.dev>";

  const sender = {
    fullName: payload.fullName?.trim() ?? "",
    email: payload.email?.trim() ?? "",
    institution: payload.institution?.trim() ?? "",
    subject: payload.subject?.trim() ?? "",
    message: payload.message?.trim() ?? "",
  };

  // Development mode: email delivery is not configured.
  if (!apiKey || !recipient) {
    console.warn(
      "[contact] Email delivery is not configured. RESEND_API_KEY and CONTACT_RECIPIENT_EMAIL must be set. See README.md for setup instructions."
    );
    return NextResponse.json(
      {
        devMode: true,
        message:
          "Development mode: email delivery is not configured, so this message was not sent.",
      },
      { status: 200 }
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: sender.email,
        subject: `Academic inquiry — ${sender.subject}`,
        text: [
          `Name: ${sender.fullName}`,
          `Email: ${sender.email}`,
          `Institution: ${sender.institution || "Not provided"}`,
          `Subject: ${sender.subject}`,
          "",
          sender.message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("[contact] Email delivery failed:", response.status, detail);
      return NextResponse.json(
        { message: "The inquiry could not be sent. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: "Inquiry sent." }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "The inquiry could not be sent. Please try again later." },
      { status: 500 }
    );
  }
}
