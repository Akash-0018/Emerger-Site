import { NextResponse } from "next/server";

const DEFAULT_API_BASE_URL =
  "https://emergeretech-api-test.azurewebsites.net/api";

const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

export async function POST(request: Request) {
  try {
    const incoming = await request.formData();

    const candidateName = String(incoming.get("candidateName") ?? "").trim();
    const candidateEmail = String(incoming.get("candidateEmail") ?? "").trim();
    const jobTitle = String(incoming.get("jobTitle") ?? "General Application").trim();
    const jobId = String(incoming.get("jobId") ?? "940").trim() || "940";
    const aboutCandidate = String(incoming.get("aboutCandidate") ?? "").trim();
    const dateOfBirth = String(incoming.get("dateOfBirth") ?? "").trim();
    const joiningDate = String(incoming.get("joiningDate") ?? "").trim();
    const gender = String(incoming.get("gender") ?? "").trim();
    const resume = incoming.get("resume");

    if (!candidateName || !candidateEmail || !candidateEmail.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid full name and email address." },
        { status: 400 }
      );
    }

    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { error: "Please upload your resume (PDF, DOC, or DOCX)." },
        { status: 400 }
      );
    }

    const isAllowedType =
      ALLOWED_MIME_TYPES.has(resume.type) || ALLOWED_EXTENSIONS.test(resume.name);
    if (!isAllowedType) {
      return NextResponse.json(
        { error: "Only PDF, DOC, or DOCX files are allowed." },
        { status: 400 }
      );
    }

    if (resume.size > MAX_RESUME_BYTES) {
      return NextResponse.json(
        { error: "Resume file must be 10 MB or smaller." },
        { status: 400 }
      );
    }

    const outbound = new FormData();
    outbound.append("candidateName", candidateName);
    outbound.append("candidateEmail", candidateEmail);
    outbound.append("JobTitle", jobTitle);
    outbound.append("jobId", jobId);
    outbound.append("aboutCandidate", aboutCandidate);
    outbound.append("dateOfBirth", dateOfBirth);
    outbound.append("joiningDate", joiningDate);
    outbound.append("gender", gender);
    outbound.append("FileToUpload", resume, resume.name);

    const apiBaseUrl = (
      process.env.EMERGERE_API_BASE_URL || DEFAULT_API_BASE_URL
    ).replace(/\/+$/, "");

    const upstreamRes = await fetch(`${apiBaseUrl}/ResumeDetail/UploadResume`, {
      method: "POST",
      body: outbound,
      signal: AbortSignal.timeout(20000),
    });

    const rawText = await upstreamRes.text().catch(() => "");
    let parsed: { message?: string; error?: string } | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (!upstreamRes.ok) {
      return NextResponse.json(
        {
          error:
            parsed?.message ||
            parsed?.error ||
            rawText ||
            `Upload failed (status ${upstreamRes.status}).`,
        },
        { status: upstreamRes.status >= 400 ? upstreamRes.status : 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: parsed?.message || "Application submitted successfully.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit your application right now. Please try again." },
      { status: 500 }
    );
  }
}
