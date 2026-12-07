"use client";

import { ArrowUpRight } from "lucide-react";
import { InteractiveOrbitStage } from "@/components/common/InteractiveOrbitStage";
import { useReveal } from "@/hooks/useReveal";
import { ROUTES } from "@/lib/routes";
import styles from "./bottomCtaBanner.module.scss";

export function BottomCtaBanner({
  onOpenContact,
}: {
  onOpenContact: () => void;
}) {
  const { ref, visible } = useReveal<HTMLElement>(0.18);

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
              let’s build what’s next
            </span>

            <h2 className={styles.heading}>
              Your Next Chapter of
              <br />
              Innovation <span>Starts Here.</span>
            </h2>

            <p className={styles.lead}>
              Across Data, AI, Analytics, Cloud, ERP and Digital Modernization.
            </p>

            <div className={styles.ctaRow}>
              <button
                type="button"
                onClick={onOpenContact}
                className={styles.primaryBtn}
              >
                Let’s Talk
                <span className={styles.primaryIcon}>
                  <ArrowUpRight size={16} />
                </span>
              </button>

              <a href={ROUTES.COMPANY} className={styles.secondaryBtn}>
                More About Us
              </a>
            </div>
          </div>

          <InteractiveOrbitStage
            visible={visible}
            onCenterClick={onOpenContact}
            variant="arrow"
          />
        </div>
      </div>
    </section>
  );
}
