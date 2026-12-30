"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import {
  getCookieConsent,
  saveCookieConsent,
} from "@/services/cookieConsent.service";
import styles from "./CookieConsentBanner.module.scss";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState<boolean>(false);
  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    getCookieConsent()
      .then((state) => {
        if (active && state.status === null) {
          setVisible(true);
        }
      })
      .catch(() => {
        // Keep banner hidden if consent endpoint is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const handleChoice = async (status: "accepted" | "rejected") => {
    setSaving(true);
    try {
      await saveCookieConsent({
        status,
        analytics: status === "accepted",
      });
      setVisible(false);
    } finally {
      setSaving(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className={styles.banner}
    >
      <div className={styles.content}>
        <p className={styles.title}>We value your privacy</p>
        <p className={styles.description}>
          We use essential cookies to keep this site working reliably and, with
          your permission, optional cookies to improve performance. Read our{" "}
          <Link href={ROUTES.PRIVACY_POLICY} className={styles.policyLink}>
            Privacy Policy
          </Link>
          .
        </p>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.rejectButton}
          disabled={saving}
          onClick={() => handleChoice("rejected")}
        >
          Reject non-essential
        </button>
        <button
          type="button"
          className={styles.acceptButton}
          disabled={saving}
          onClick={() => handleChoice("accepted")}
        >
          Accept all
        </button>
      </div>
    </div>
  );
}
