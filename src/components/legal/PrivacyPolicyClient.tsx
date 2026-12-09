"use client";

import { useState } from "react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PRIVACY_SECTIONS } from "@/data/privacyData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./PrivacyPolicyClient.module.scss";

export function PrivacyPolicyClient() {
  const [contactOpen, setContactOpen] = useState(false);
  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: docRef, visible: docVisible } = useReveal<HTMLElement>(0.05);

  const openContact = () => setContactOpen(true);

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        <section ref={heroRef} className={styles.heroSection}>
          <div
            className={`${styles.heroBanner} ${
              heroVisible ? styles.revealVisible : styles.revealHidden
            }`}
          >
            <div className={styles.heroLeft}>
              <h1 className={styles.heroTitle}>
                <span className={styles.heroBar} aria-hidden="true" />
                Privacy policy
              </h1>
            </div>

            <div className={styles.heroGraphic}>
              <div className={styles.orbitStage} aria-hidden="true">
                <div className={styles.orbitRingOuter}>
                  <span className={`${styles.orbitDot} ${styles.orbitDotA}`} />
                  <span className={`${styles.orbitDot} ${styles.orbitDotB}`} />
                </div>
                <div className={styles.orbitRingInner}>
                  <span className={`${styles.orbitDot} ${styles.orbitDotC}`} />
                  <span className={`${styles.orbitDot} ${styles.orbitDotD}`} />
                </div>
              </div>

              <img
                src="/media/privacy-policy-hero.png"
                alt="Data privacy and security shield"
                className={styles.heroGraphicImg}
              />
            </div>
          </div>
        </section>

        <section ref={docRef} className={styles.docSection}>
          <div className={styles.docContainer}>
            <div
              className={`${styles.docCard} ${
                docVisible ? styles.revealVisible : styles.revealHidden
              }`}
            >
              <div className={styles.docHeader}>
                <h2 className={styles.docTitle}>
                  <span className={styles.docTitleWrap}>
                    <span className={styles.docTopBar} aria-hidden="true" />
                    Privacy
                  </span>{" "}
                  <span className={styles.headingBlue}>Policy</span>
                </h2>
              </div>

              <div className={styles.sectionList}>
                {PRIVACY_SECTIONS.map((sec) => (
                  <article key={sec.num} className={styles.policyBlock}>
                    <h3 className={styles.blockTitle}>
                      {sec.num} {sec.title}
                    </h3>

                    {sec.intro && <p className={styles.blockText}>{sec.intro}</p>}

                    {sec.bullets && (
                      <ul className={styles.bulletList}>
                        {sec.bullets.map((b, idx) => (
                          <li key={idx} className={styles.bulletItem}>
                            {b.label && (
                              <strong className={styles.bulletLabel}>
                                {b.label}:{" "}
                              </strong>
                            )}
                            {b.isEmail ? (
                              <a
                                href={`mailto:${b.text}`}
                                className={styles.emailLink}
                              >
                                {b.text}
                              </a>
                            ) : (
                              <span>{b.text}</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer onOpenContact={openContact} />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
