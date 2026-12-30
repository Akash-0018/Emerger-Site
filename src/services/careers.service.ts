import { apiClient } from "./apiClient";
import { API_ROUTES } from "@/lib/routes";
import type { JobOpening } from "@/data/careersData";

export interface JobContentBlock {
  type: "heading" | "subheading" | "paragraph" | "bullet" | "subbullet";
  text: string;
}

export type CareerJobItem = Omit<JobOpening, "id" | "type"> & {
  id: string | number;
  type: "Full-time" | "Contract" | "Contract-to-hire" | "Internship";
  notice?: string;
  contentBlocks?: JobContentBlock[];
};

export interface JobsListResponse {
  ok?: boolean;
  jobs?: CareerJobItem[];
  error?: string;
}

export interface CareerApplicationPayload {
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  jobId?: string | number;
  aboutCandidate: string;
  resume: File;
}

export interface CareerApplicationResponse {
  ok: boolean;
  message?: string;
  error?: string;
}

export async function getOpenJobs(): Promise<CareerJobItem[]> {
  const { data } = await apiClient.get<JobsListResponse>(API_ROUTES.JOBS, {
    headers: { "Cache-Control": "no-store" },
  });
  if (data?.ok && Array.isArray(data.jobs)) {
    return data.jobs;
  }
  throw new Error(data?.error || "Unable to load open roles right now.");
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<CareerApplicationResponse> {
  const formData = new FormData();
  formData.append("candidateName", payload.candidateName);
  formData.append("candidateEmail", payload.candidateEmail);
  formData.append("jobTitle", payload.jobTitle);
  if (payload.jobId !== undefined && String(payload.jobId).trim() !== "") {
    formData.append("jobId", String(payload.jobId));
  }
  formData.append("aboutCandidate", payload.aboutCandidate);
  formData.append("resume", payload.resume, payload.resume.name);

  const { data } = await apiClient.post<CareerApplicationResponse>(
    API_ROUTES.CAREERS_APPLY,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 65000,
    }
  );
  return data;
}
