import { apiClient } from "./apiClient";
import { API_ROUTES } from "@/lib/routes";

export interface ContactPayload {
  name: string;
  email: string;
  service?: string;
  phone?: string;
  message: string;
}

export interface ContactResponse {
  ok: boolean;
  received: {
    name: string;
    email: string;
    service: string;
  };
}

export async function submitContactInquiry(
  payload: ContactPayload
): Promise<ContactResponse> {
  const { data } = await apiClient.post<ContactResponse>(
    API_ROUTES.CONTACT,
    payload
  );
  return data;
}
