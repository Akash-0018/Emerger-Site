"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Play } from "lucide-react";
import { FOOTER_INDUSTRIES, FOOTER_OFFICES } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import { SITE_META } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import styles from "./Footer.module.scss";

const FOOTER_SERVICES = [
  { label: "Data Engineering", href: "/services/data-foundations" },
  { label: "Advanced Analytics", href: "/services/decision-intelligence" },
  { label: "Application Engineering", href: "/services/application-engineering" },
  { label: "ERP Services", href: "/services/erp-services" },
  { label: "Cloud & Managed Services", href: "/services/cloud-platform-services" },
  { label: "Fusefy Services", href: "https://www.fusefy.ai/", external: true },
  { label: "Talent Augmentation", href: "/services/technology-staffing" },
];

const DELAY_CLASSES = [styles.delay0, styles.delay1, styles.delay2];

function FlagBadge({ code }: { code: string }) {
  if (code === "US") {
    return (
      <svg viewBox="0 0 36 24" className={styles.flagSvg}>
        <rect width="36" height="24" fill="#fff" />
        {[0, 4, 8, 12, 16, 20].map((y) => (
          <rect key={y} y={y} width="36" height="2" fill="#B22234" />
        ))}
        <rect width="16" height="13" fill="#3C3B6E" />
      </svg>
    );
  }
  if (code === "AE") {
    return (
      <svg viewBox="0 0 36 24" className={styles.flagSvg}>
        <rect width="36" height="8" fill="#00732F" />
        <rect y="8" width="36" height="8" fill="#fff" />
        <rect y="16" width="36" height="8" fill="#000" />
        <rect width="9" height="24" fill="#FF0000" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 24" className={styles.flagSvg}>
      <rect width="36" height="8" fill="#FF9933" />
      <rect y="8" width="36" height="8" fill="#fff" />
      <rect y="16" width="36" height="8" fill="#138808" />
      <circle cx="18" cy="12" r="2.8" stroke="#000080" strokeWidth="1" fill="none" />
    </svg>
  );
}

export function Footer({ onOpenContact }: { onOpenContact: () => void }) {
  const { ref: officeRef, visible: officeVisible } =
    useReveal<HTMLDivElement>(0.15, false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.topGrid}>
          <div>
            <Link href="#top">
              <img
                src="/media/emergere-logo.png"
                alt="Emergere Technologies — Technology Onwards and Upwards"
                className={styles.brandLogo}
              />
            </Link>
            <p className={styles.brandDesc}>
              We architect intelligent data and application solutions while
              providing the expert technology talent you need to succeed.
            </p>
            <Link
              href={SITE_META.LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Emergere Technologies LinkedIn"
              className={styles.linkedinBtn}
            >
              in
            </Link>
          </div>

          <div>
            <div className={styles.colBar} />
            <h3 className={styles.colTitle}>Navigation</h3>
            <ul className={styles.colList}>
              {[
                { label: "Home", href: "#top" },
                { label: "About Us", href: ROUTES.COMPANY },
                { label: "Insights", href: ROUTES.PARTNERS },
                { label: "Careers", href: ROUTES.CULTURE },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.colLink}>
                    <Play className={styles.colBullet} />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className={styles.colLink}
                >
                  <Play className={styles.colBullet} />
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <div className={styles.colBar} />
            <h3 className={styles.colTitle}>Services</h3>
            <ul className={styles.colList}>
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={styles.colLink}
                  >
                    <Play className={styles.colBullet} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className={styles.colBar} />
            <h3 className={styles.colTitle}>Industries</h3>
            <ul className={styles.colList}>
              {FOOTER_INDUSTRIES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.colLink}>
                    <Play className={styles.colBullet} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={officeRef} className={styles.officeGrid}>
          {FOOTER_OFFICES.map((office, idx) => (
            <Link
              key={office.title}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                office.query
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.officeCard} ${
                officeVisible ? styles.officeVisible : styles.officeHidden
              } ${officeVisible ? DELAY_CLASSES[idx] : ""}`}
            >
              <div className={styles.flagWrap}>
                <FlagBadge code={office.flag} />
              </div>
              <div className={styles.officeBody}>
                <h4 className={styles.officeTitle}>{office.title}</h4>
                <p className={styles.officeAddr}>{office.address}</p>
              </div>
              <span className={styles.officeArrow}>
                <ArrowUpRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>
            © 2026 Emergere Technologies. All Rights Reserved.
          </p>
          <div className={styles.legalRight}>
            <Link href="#top" className={styles.privacyPill}>
              <span className={styles.privacyDot} />
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className={styles.scrollTopBtn}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
