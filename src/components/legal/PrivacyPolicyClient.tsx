"use client";

import { useEffect, useRef, useState } from "react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PRIVACY_SECTIONS, type PrivacySection } from "@/data/privacyData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./PrivacyPolicyClient.module.scss";

interface PolicyBlockProps {
  section: PrivacySection;
  index: number;
}

function PolicyBlock({ section, index }: PolicyBlockProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.12);
  const directionClass =
    index % 2 === 0 ? styles.blockFromLeft : styles.blockFromRight;

  return (
    <article
      ref={ref}
      className={`${styles.policyBlock} ${directionClass} ${
        visible ? styles.revealVisible : styles.revealHidden
      }`}
    >
      <h3 className={styles.blockTitle}>
        {section.num} {section.title}
      </h3>

      {section.intro && <p className={styles.blockText}>{section.intro}</p>}

      {section.bullets && (
        <ul className={styles.bulletList}>
          {section.bullets.map((b, idx) => (
            <li key={idx} className={styles.bulletItem}>
              {b.label && (
                <strong className={styles.bulletLabel}>{b.label}: </strong>
              )}
              {b.isEmail ? (
                <a href={`mailto:${b.text}`} className={styles.emailLink}>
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
  );
}

export function PrivacyPolicyClient() {
  const [contactOpen, setContactOpen] = useState(false);
  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: docRef, visible: docVisible } = useReveal<HTMLElement>(0.05);
  const heroBannerRef = useRef<HTMLDivElement>(null);
  const graphicTiltRef = useRef<HTMLDivElement>(null);
  const orbitTiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const banner = heroBannerRef.current;
    const graphic = graphicTiltRef.current;
    const orbit = orbitTiltRef.current;
    if (!banner || !graphic || !orbit) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let nx = 0;
    let ny = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = banner.getBoundingClientRect();
      nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      nx = 0;
      ny = 0;
    };

    banner.addEventListener("pointermove", onPointerMove);
    banner.addEventListener("pointerleave", onPointerLeave);

    const animateTilt = () => {
      tx += (nx - tx) * 0.08;
      ty += (ny - ty) * 0.08;

      graphic.style.transform = `perspective(900px) rotateX(${(-ty * 7).toFixed(
        2
      )}deg) rotateY(${(tx * 9).toFixed(2)}deg) translate3d(${(tx * 10).toFixed(
        1
      )}px, ${(ty * 8).toFixed(1)}px, 0)`;

      orbit.style.transform = `perspective(900px) rotateX(${(-ty * 5).toFixed(
        2
      )}deg) rotateY(${(tx * 7).toFixed(2)}deg) translate3d(${(-tx * 8).toFixed(
        1
      )}px, ${(-ty * 6).toFixed(1)}px, 0)`;

      rafId = requestAnimationFrame(animateTilt);
    };

    rafId = requestAnimationFrame(animateTilt);

    return () => {
      cancelAnimationFrame(rafId);
      banner.removeEventListener("pointermove", onPointerMove);
      banner.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const openContact = () => setContactOpen(true);

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        <section ref={heroRef} className={styles.heroSection}>
          <div
            ref={heroBannerRef}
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

            <div ref={graphicTiltRef} className={styles.heroGraphic}>
              <div
                ref={orbitTiltRef}
                className={styles.orbitStage}
                aria-hidden="true"
              >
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
                {PRIVACY_SECTIONS.map((sec, idx) => (
                  <PolicyBlock key={sec.num} section={sec} index={idx} />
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
