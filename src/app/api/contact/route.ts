import { NextResponse } from "next/server";
import { EMAIL_REGEX, FORM_LIMITS } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const service =
      typeof body?.service === "string" ? body.service.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !EMAIL_REGEX.test(email) || !message) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and project details." },
        { status: 400 }
      );
    }

    if (
      name.length > FORM_LIMITS.NAME_MAX ||
      email.length > FORM_LIMITS.EMAIL_MAX ||
      phone.length > FORM_LIMITS.PHONE_MAX ||
      service.length > FORM_LIMITS.SERVICE_MAX ||
      message.length > FORM_LIMITS.MESSAGE_MAX
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the maximum allowed length." },
        { status: 400 }
      );
    }

    const formattedMessage = service
      ? `[Topic: ${service}]\n\n${message}`
      : message;

    const rawBaseUrl = process.env.EMERGERE_API_BASE_URL?.trim();
    if (!rawBaseUrl) {
      return NextResponse.json(
        { error: "Contact API is not configured on the server." },
        { status: 500 }
      );
    }
    const apiBaseUrl = rawBaseUrl.replace(/\/+$/, "");

    const upstreamRes = await fetch(`${apiBaseUrl}/ContactUs/AddContact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contactName: name,
        contactEmail: email,
        contactPhone: phone,
        contactMessage: formattedMessage,
      }),
      signal: AbortSignal.timeout(45000),
    });

    if (!upstreamRes.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to submit your inquiry right now. Please try again later.",
        },
        { status: upstreamRes.status >= 400 ? upstreamRes.status : 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      received: { name, email, service, phone },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send your inquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
