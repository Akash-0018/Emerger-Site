import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const COOKIE_CONSENT_NAME = "emergere_cookie_consent";
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export interface CookieConsentState {
  status: "accepted" | "rejected" | null;
  analytics: boolean;
  updatedAt: string | null;
}

function parseConsentCookie(raw: string | undefined): CookieConsentState {
  if (!raw) {
    return { status: null, analytics: false, updatedAt: null };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (parsed.status === "accepted" || parsed.status === "rejected") {
      return {
        status: parsed.status,
        analytics: parsed.status === "accepted" ? Boolean(parsed.analytics) : false,
        updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : null,
      };
    }
  } catch {
    // Malformed cookie falls through to unconsented state
  }
  return { status: null, analytics: false, updatedAt: null };
}

export async function GET(): Promise<NextResponse<CookieConsentState>> {
  const store = await cookies();
  const state = parseConsentCookie(store.get(COOKIE_CONSENT_NAME)?.value);
  return NextResponse.json(state);
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as {
      status?: unknown;
      analytics?: unknown;
    };

    if (body?.status !== "accepted" && body?.status !== "rejected") {
      return NextResponse.json(
        { error: "Invalid consent status." },
        { status: 400 }
      );
    }

    const state: CookieConsentState = {
      status: body.status,
      analytics: body.status === "accepted" ? Boolean(body.analytics ?? true) : false,
      updatedAt: new Date().toISOString(),
    };

    const response = NextResponse.json(state);
    response.cookies.set(COOKIE_CONSENT_NAME, JSON.stringify(state), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ONE_YEAR_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to save cookie preference." },
      { status: 400 }
    );
  }
}
