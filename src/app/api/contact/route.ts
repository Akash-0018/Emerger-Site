import { NextResponse } from "next/server";

const DEFAULT_API_BASE_URL =
  "https://emergeretech-api-test.azurewebsites.net/api";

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

    if (!name || !email || !email.includes("@") || !message) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and project details." },
        { status: 400 }
      );
    }

    const formattedMessage = service
      ? `[Topic: ${service}]\n\n${message}`
      : message;

    const apiBaseUrl = (
      process.env.EMERGERE_API_BASE_URL || DEFAULT_API_BASE_URL
    ).replace(/\/+$/, "");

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
      signal: AbortSignal.timeout(12000),
    });

    if (!upstreamRes.ok) {
      const upstreamText = await upstreamRes.text().catch(() => "");
      return NextResponse.json(
        {
          error:
            upstreamText ||
            `Failed to submit inquiry (status ${upstreamRes.status}).`,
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
