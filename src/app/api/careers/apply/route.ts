import { NextResponse } from "next/server";
import { EMAIL_REGEX, FORM_LIMITS, RESUME_UPLOAD } from "@/lib/constants";

export async function POST(request: Request) {
  try {
    const incoming = await request.formData();

    const candidateName = String(incoming.get("candidateName") ?? "").trim();
    const candidateEmail = String(incoming.get("candidateEmail") ?? "").trim();
    const jobTitle = String(incoming.get("jobTitle") ?? "General Application").trim();
    const jobId = String(incoming.get("jobId") ?? "").trim();
    const aboutCandidate = String(incoming.get("aboutCandidate") ?? "").trim();
    const dateOfBirth = String(incoming.get("dateOfBirth") ?? "").trim();
    const joiningDate = String(incoming.get("joiningDate") ?? "").trim();
    const gender = String(incoming.get("gender") ?? "").trim();
    const resume = incoming.get("resume");

    if (!candidateName || !candidateEmail || !EMAIL_REGEX.test(candidateEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid full name and email address." },
        { status: 400 }
      );
    }

    if (
      candidateName.length > FORM_LIMITS.NAME_MAX ||
      candidateEmail.length > FORM_LIMITS.EMAIL_MAX ||
      jobTitle.length > FORM_LIMITS.JOB_TITLE_MAX ||
      aboutCandidate.length > FORM_LIMITS.MESSAGE_MAX
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the maximum allowed length." },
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
      RESUME_UPLOAD.ALLOWED_MIME_TYPES.has(resume.type) ||
      RESUME_UPLOAD.ALLOWED_EXTENSIONS.test(resume.name);
    if (!isAllowedType) {
      return NextResponse.json(
        { error: "Only PDF, DOC, or DOCX files are allowed." },
        { status: 400 }
      );
    }

    if (resume.size > RESUME_UPLOAD.MAX_BYTES) {
      return NextResponse.json(
        { error: "Resume file must be 10 MB or smaller." },
        { status: 400 }
      );
    }

    const outbound = new FormData();
    outbound.append("candidateName", candidateName);
    outbound.append("candidateEmail", candidateEmail);
    outbound.append("JobTitle", jobTitle);
    if (jobId) {
      outbound.append("jobId", jobId);
    }
    outbound.append("aboutCandidate", aboutCandidate);
    outbound.append("dateOfBirth", dateOfBirth);
    outbound.append("joiningDate", joiningDate);
    outbound.append("gender", gender);
    outbound.append("FileToUpload", resume, resume.name);

    const rawBaseUrl = process.env.EMERGERE_API_BASE_URL?.trim();
    if (!rawBaseUrl) {
      return NextResponse.json(
        { error: "Careers API is not configured on the server." },
        { status: 500 }
      );
    }
    const apiBaseUrl = rawBaseUrl.replace(/\/+$/, "");

    const upstreamRes = await fetch(`${apiBaseUrl}/ResumeDetail/UploadResume`, {
      method: "POST",
      body: outbound,
      signal: AbortSignal.timeout(60000),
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
            "Unable to submit your application right now. Please try again later.",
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
