import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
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

    // Hook CRM / email provider (Resend, SendGrid, HubSpot) here
    return NextResponse.json({
      ok: true,
      received: { name, email, service },
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
