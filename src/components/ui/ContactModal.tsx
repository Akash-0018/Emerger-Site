"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { NAV_SERVICES } from "@/data/siteData";
import { submitContactInquiry } from "@/services/contact.service";
import { getErrorMessage } from "@/utils/errorUtils";
import styles from "./contactModal.module.scss";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(NAV_SERVICES[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await submitContactInquiry({ name, email, service, message });
      setDone(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setDone(false);
    setError("");
    setName("");
    setEmail("");
    setMessage("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact Emergere Technologies"
      className={styles.backdrop}
    >
      <div className={styles.dialog}>
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className={styles.closeBtn}
        >
          <X size={16} />
        </button>

        {done ? (
          <div className={styles.successWrap}>
            <CheckCircle2 className={styles.successIcon} />
            <h3 className={styles.successTitle}>Inquiry Received</h3>
            <p className={styles.successText}>
              Thank you for reaching out. Our engineering team will connect with
              you shortly.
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
            <div className={styles.eyebrow}>GET IN TOUCH</div>
            <h3 className={styles.title}>Let’s Build What’s Next</h3>
            <p className={styles.subtitle}>
              Tell us about your Data, AI, Cloud, or ERP initiative.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div>
                <label className={styles.label}>Full Name</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className={styles.input}
                />
              </div>

              <div>
                <label className={styles.label}>Work Email</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className={styles.input}
                />
              </div>

              <div>
                <label className={styles.label}>Area of Interest</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={styles.input}
                >
                  {NAV_SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={styles.label}>Project Details</label>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your goals or timeline..."
                  className={styles.input}
                />
              </div>

              {error && <p className={styles.errorText}>{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className={styles.submitBtn}
              >
                {submitting ? "Sending..." : "Send Inquiry ↗"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
