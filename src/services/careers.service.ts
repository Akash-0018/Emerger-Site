import { apiClient } from "./apiClient";
import { API_ROUTES } from "@/lib/routes";
import type { CareerJobItem } from "@/types/careers";

export interface CareerJobsResponse {
  ok?: boolean;
  jobs?: CareerJobItem[];
  error?: string;
}

export interface CareerApplicationPayload {
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  jobId: string | number;
  aboutCandidate: string;
  resume: File;
}

export interface CareerApplicationResponse {
  ok?: boolean;
  message?: string;
  error?: string;
}

/** Fetches open career roles from the backend jobs endpoint. */
export async function getCareerJobs(): Promise<CareerJobItem[]> {
  const { data } = await apiClient.get<CareerJobsResponse>(API_ROUTES.JOBS, {
    headers: { "Cache-Control": "no-store" },
  });
  if (data?.ok && Array.isArray(data.jobs)) {
    return data.jobs;
  }
  throw new Error(data?.error || "Unable to load open roles right now.");
}

/** Submits a job or internship application with resume attachment. */
export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<CareerApplicationResponse> {
  const formData = new FormData();
  formData.append("candidateName", payload.candidateName.trim());
  formData.append("candidateEmail", payload.candidateEmail.trim());
  formData.append("jobTitle", payload.jobTitle);
  formData.append("jobId", String(payload.jobId));
  formData.append("aboutCandidate", payload.aboutCandidate.trim());
  formData.append("resume", payload.resume, payload.resume.name);

  const { data } = await apiClient.post<CareerApplicationResponse>(
    API_ROUTES.CAREERS_APPLY,
    formData
  );
  return data;
}
