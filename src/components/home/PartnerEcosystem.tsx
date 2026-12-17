"use client";

import { PARTNERS } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./PartnerEcosystem.module.scss";

const PARTNER_DELAYS = [styles.pd0, styles.pd1, styles.pd2, styles.pd3];

export function PartnerEcosystem() {
  const { ref, visible } = useReveal<HTMLElement>(0.12, false);

  return (
    <section id="partners" ref={ref} className={styles.section}>
      <div className={styles.inner}>
        <div
          className={`${styles.header} ${
            visible ? styles.headerVisible : styles.headerHidden
          }`}
        >
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowBar} />
            Partner Ecosystem
          </div>
          <h2 className={styles.heading}>
            <span className={styles.headingBlue}>Our Ecosystem</span> of
            <br />
            Technology Partners
          </h2>
        </div>

        <div className={styles.grid}>
          {PARTNERS.map((partner, idx) => (
            <div
              key={partner.name}
              className={`${styles.card} ${
                visible ? `${styles.cardVisible} ${PARTNER_DELAYS[idx]}` : styles.cardHidden
              }`}
            >
              <div className={styles.topAccent} />
              <img
                src={partner.src}
                alt={partner.name}
                className={styles.logo}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
