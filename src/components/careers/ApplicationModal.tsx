"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, FileText, Trash2, UploadCloud } from "lucide-react";
import { API_ROUTES } from "@/lib/routes";
import { getErrorMessage } from "@/utils/errorUtils";
import styles from "./ApplicationModal.module.scss";

const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

interface ApplicationModalProps {
  roleTitle: string | null;
  jobId?: number | string;
  onClose: () => void;
}

export function ApplicationModal({
  roleTitle,
  jobId = "940",
  onClose,
}: ApplicationModalProps) {
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [resume, setResume] = useState<File | null>(null);
  const [message, setMessage] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const resetAndClose = () => {
    setDone(false);
    setError("");
    setFullName("");
    setEmail("");
    setResume(null);
    setMessage("");
    onClose();
  };

  useEffect(() => {
    if (!roleTitle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        resetAndClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleTitle]);

  if (!roleTitle) return null;

  const handleFileChange = (file: File | null) => {
    setError("");
    if (!file) {
      setResume(null);
      return;
    }
    const validType =
      ALLOWED_MIME_TYPES.has(file.type) || ALLOWED_EXTENSIONS.test(file.name);
    if (!validType) {
      setError("Only PDF, DOC, or DOCX files are allowed.");
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setError("Resume file must be 10 MB or smaller.");
      return;
    }
    setResume(file);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim()) {
      setError("Please enter your full name and email address.");
      return;
    }

    if (!resume) {
      setError("Please upload your resume (PDF, DOC, or DOCX).");
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("candidateName", fullName.trim());
      formData.append("candidateEmail", email.trim());
      formData.append("jobTitle", roleTitle);
      formData.append("jobId", String(jobId));
      formData.append("aboutCandidate", message.trim());
      formData.append("resume", resume, resume.name);

      const res = await fetch(API_ROUTES.CAREERS_APPLY, {
        method: "POST",
        body: formData,
      });

      const data = (await res.json().catch(() => null)) as {
        error?: string;
        message?: string;
      } | null;

      if (!res.ok) {
        throw new Error(data?.error || "Upload failed. Please try again.");
      }

      setDone(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-modal-title"
      onClick={resetAndClose}
      className={styles.backdrop}
    >
      <div onClick={(e) => e.stopPropagation()} className={styles.dialog}>
        {done ? (
          <div className={styles.successWrap}>
            <CheckCircle2 className={styles.successIcon} />
            <h3 id="application-modal-title" className={styles.successTitle}>
              Application Submitted
            </h3>
            <p className={styles.successText}>
              Thank you for applying. Our talent team will review your resume
              and get back to you shortly.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className={styles.doneBtn}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 id="application-modal-title" className={styles.title}>
              Apply for {roleTitle}
            </h3>
            <p className={styles.subtitle}>
              Upload your resume and our talent team will get back to you.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="app-full-name" className={styles.label}>
                  Full name
                </label>
                <input
                  id="app-full-name"
                  required
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="app-email" className={styles.label}>
                  Email
                </label>
                <input
                  id="app-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="app-resume" className={styles.label}>
                  Upload Resume (PDF, DOC, DOCX · max 10 MB)
                </label>
                <div className={styles.dropzone}>
                  {!resume ? (
                    <>
                      <input
                        id="app-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) =>
                          handleFileChange(e.target.files?.[0] ?? null)
                        }
                        className={styles.fileInput}
                        aria-label="Upload your resume"
                      />
                      <UploadCloud size={22} className={styles.uploadIcon} />
                      <span className={styles.uploadText}>
                        Choose file or{" "}
                        <strong>drag &amp; drop it here</strong>
                      </span>
                    </>
                  ) : (
                    <div className={styles.fileSelected}>
                      <FileText size={18} className={styles.fileIcon} />
                      <span className={styles.fileName}>{resume.name}</span>
                      <button
                        type="button"
                        onClick={() => setResume(null)}
                        aria-label="Remove resume"
                        className={styles.removeFileBtn}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="app-message" className={styles.label}>
                  Short note (optional)
                </label>
                <textarea
                  id="app-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Anything else you’d like us to know..."
                  className={styles.textarea}
                />
              </div>

              {error && <p className={styles.errorText}>{error}</p>}

              <div className={styles.actions}>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className={styles.cancelBtn}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className={styles.submitBtn}
                >
                  {submitting ? "Uploading..." : "Submit Application"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
