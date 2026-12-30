import { apiClient } from "./apiClient";
import { API_ROUTES } from "@/lib/routes";

export interface CookieConsentState {
  status: "accepted" | "rejected" | null;
  analytics: boolean;
  updatedAt: string | null;
}

export interface CookieConsentPayload {
  status: "accepted" | "rejected";
  analytics?: boolean;
}

export async function getCookieConsent(): Promise<CookieConsentState> {
  const { data } = await apiClient.get<CookieConsentState>(
    API_ROUTES.COOKIE_CONSENT
  );
  return data;
}

export async function saveCookieConsent(
  payload: CookieConsentPayload
): Promise<CookieConsentState> {
  const { data } = await apiClient.post<CookieConsentState>(
    API_ROUTES.COOKIE_CONSENT,
    payload
  );
  return data;
}
