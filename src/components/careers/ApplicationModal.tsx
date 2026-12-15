"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitContactInquiry } from "@/services/contact.service";
import { getErrorMessage } from "@/utils/errorUtils";
import styles from "./ApplicationModal.module.scss";

interface ApplicationModalProps {
  roleTitle: string | null;
  onClose: () => void;
}

export function ApplicationModal({
  roleTitle,
  onClose,
}: ApplicationModalProps) {
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [resumeLink, setResumeLink] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [done, setDone] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const resetAndClose = () => {
    setDone(false);
    setError("");
    setFullName("");
    setEmail("");
    setResumeLink("");
    setMessage("");
    onClose();
  };

  useEffect(() => {
    if (!roleTitle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [roleTitle, onClose]);

  if (!roleTitle) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const details = message.trim()
        ? `Resume / LinkedIn: ${resumeLink.trim()}\n\n${message.trim()}`
        : `Resume / LinkedIn: ${resumeLink.trim()}`;

      await submitContactInquiry({
        name: fullName.trim(),
        email: email.trim(),
        service: `Careers - ${roleTitle}`,
        message: details,
      });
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
              Thank you for applying. Our talent team will review your profile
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
              Share your details and our talent team will get back to you.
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
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="app-resume-link" className={styles.label}>
                  Resume / LinkedIn link
                </label>
                <input
                  id="app-resume-link"
                  required
                  type="url"
                  value={resumeLink}
                  onChange={(e) => setResumeLink(e.target.value)}
                  placeholder="https://"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="app-message" className={styles.label}>
                  Message (optional)
                </label>
                <textarea
                  id="app-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={styles.textarea}
                />
              </div>

              {error && <p className={styles.errorMsg}>{error}</p>}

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
                  {submitting ? "Submitting..." : "Submit application"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
