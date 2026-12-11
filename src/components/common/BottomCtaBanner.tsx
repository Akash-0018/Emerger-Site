"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InteractiveOrbitStage } from "@/components/common/InteractiveOrbitStage";
import { useReveal } from "@/hooks/useReveal";
import { ROUTES } from "@/lib/routes";
import styles from "./BottomCtaBanner.module.scss";

interface BottomCtaBannerProps {
  onOpenContact: () => void;
  eyebrow?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  headingSuffix?: string;
  lead?: string | null;
  ctaLabel?: string;
  showSecondaryCta?: boolean;
  orbitVariant?: "arrow" | "contact" | "industries";
}

export function BottomCtaBanner({
  onOpenContact,
  eyebrow = "let’s build what’s next",
  headingPrefix,
  headingHighlight,
  headingSuffix,
  lead = "Across Data, AI, Analytics, Cloud, ERP and Digital Modernization.",
  ctaLabel = "Let’s Talk",
  showSecondaryCta = true,
  orbitVariant = "arrow",
}: BottomCtaBannerProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.18, false);

  return (
    <section ref={ref} className={styles.section}>
      <div
        className={`${styles.banner} ${
          visible ? styles.bannerVisible : styles.bannerHidden
        }`}
      >
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <span className={styles.eyebrow}>
              <i />
              {eyebrow}
            </span>

            <h2 className={styles.heading}>
              {headingPrefix ? (
                <>
                  {headingPrefix} <span>{headingHighlight}</span>
                  {headingSuffix ? ` ${headingSuffix}` : ""}
                </>
              ) : (
                <>
                  Your Next Chapter of
                  <br />
                  Innovation <span>Starts Here.</span>
                </>
              )}
            </h2>

            {lead && <p className={styles.lead}>{lead}</p>}

            <div className={styles.ctaRow}>
              <button
                type="button"
                onClick={onOpenContact}
                className={styles.primaryBtn}
              >
                {ctaLabel}
                <span className={styles.primaryIcon}>
                  <ArrowUpRight size={16} />
                </span>
              </button>

              {showSecondaryCta && (
                <Link href={ROUTES.COMPANY} className={styles.secondaryBtn}>
                  More About Us
                </Link>
              )}
            </div>
          </div>

          <InteractiveOrbitStage
            visible={visible}
            onCenterClick={onOpenContact}
            variant={orbitVariant}
          />
        </div>
      </div>
    </section>
  );
}
