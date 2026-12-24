"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProofCardItem } from "@/types/insight";
import { useReveal } from "@/hooks/useReveal";
import styles from "./ServiceProofSection.module.scss";

interface ServiceProofSectionProps {
  serviceSlug: string;
  items: ProofCardItem[];
}

export function ServiceProofSection({
  serviceSlug,
  items,
}: ServiceProofSectionProps) {
  const [startIdx, setStartIdx] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>(0.1, false);
  const railRef = useRef<HTMLDivElement>(null);

  const isSingle = items.length === 1;
  const showArrows = items.length > 2;
  const maxStart = Math.max(0, items.length - 2);
  const canPrev = startIdx > 0;
  const canNext = startIdx < maxStart;

  useEffect(() => {
    setStartIdx(0);
  }, [serviceSlug]);

  useEffect(() => {
    if (railRef.current) {
      railRef.current.style.setProperty("--proof-index", String(startIdx));
    }
  }, [startIdx]);

  if (items.length === 0) return null;

  const handlePrev = () => {
    if (canPrev) setStartIdx((prev) => prev - 1);
  };

  const handleNext = () => {
    if (canNext) setStartIdx((prev) => prev + 1);
  };

  return (
    <section
      ref={ref}
      className={styles.section}
      aria-label="Proof and related insights"
    >
      <div className={styles.surface}>
        <div className={styles.inner}>
          {showArrows && (
            <div className={styles.controlsRow}>
              <button
                type="button"
                onClick={handlePrev}
                disabled={!canPrev}
                aria-label="Previous insight"
                className={styles.navBtn}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={!canNext}
                aria-label="Next insight"
                className={styles.navBtn}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          <div
            className={`${styles.layout} ${
              isSingle ? styles.layoutSingle : ""
            }`}
          >
            <div
              className={`${styles.headingCol} ${
                visible ? styles.visible : styles.hidden
              }`}
            >
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowBar} aria-hidden="true" />
                Proof
              </span>
              <h2 className={styles.heading}>
                Where we’ve
                <br />
                <span className={styles.headingBlue}>done this.</span>
              </h2>
            </div>

            {isSingle ? (
              <div className={styles.cardsGridSingle}>
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`${styles.card} ${styles.cardFeatured} ${
                      visible ? styles.visible : styles.hidden
                    }`}
                  >
                    <div className={styles.cardTop}>
                      {item.partnerLogo ? (
                        <img
                          src={item.partnerLogo}
                          alt={item.partnerName || item.tag}
                          className={styles.partnerLogo}
                        />
                      ) : (
                        <span className={styles.tagPill}>{item.tag}</span>
                      )}
                      <span className={styles.headerLabel}>
                        {item.headerLabel}
                      </span>
                    </div>

                    <div className={styles.cardBody}>
                      <span className={styles.typeLabel}>{item.typeLabel}</span>
                      <h3 className={styles.cardTitle}>{item.title}</h3>
                      <span className={styles.ctaRow}>
                        {item.ctaLabel}
                        <ArrowRight size={15} className={styles.ctaArrow} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div
                className={`${styles.carouselViewport} ${
                  visible ? styles.visible : styles.hidden
                }`}
              >
                <div ref={railRef} className={styles.carouselRail}>
                  {items.map((item, idx) => {
                    const isFeatured = idx === startIdx;
                    const isInView = idx >= startIdx && idx < startIdx + 2;
                    return (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={`${styles.card} ${styles.cardSlide} ${
                          isFeatured ? styles.cardFeatured : styles.cardLight
                        } ${
                          isInView ? styles.cardInView : styles.cardOutOfView
                        }`}
                      >
                        <div className={styles.cardTop}>
                          {item.partnerLogo ? (
                            <img
                              src={item.partnerLogo}
                              alt={item.partnerName || item.tag}
                              className={styles.partnerLogo}
                            />
                          ) : (
                            <span className={styles.tagPill}>{item.tag}</span>
                          )}
                          <span className={styles.headerLabel}>
                            {item.headerLabel}
                          </span>
                        </div>

                        <div className={styles.cardBody}>
                          <span className={styles.typeLabel}>
                            {item.typeLabel}
                          </span>
                          <h3 className={styles.cardTitle}>{item.title}</h3>
                          <span className={styles.ctaRow}>
                            {item.ctaLabel}
                            <ArrowRight size={15} className={styles.ctaArrow} />
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
