"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProofItemsForService } from "@/data/serviceProofData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./ServiceProofSection.module.scss";

interface ServiceProofSectionProps {
  serviceSlug: string;
}

export function ServiceProofSection({ serviceSlug }: ServiceProofSectionProps) {
  const items = getProofItemsForService(serviceSlug);
  const [startIdx, setStartIdx] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>(0.1, false);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLSpanElement>(null);

  const isSingle = items.length === 1;
  const isScrollDriven = items.length > 2;
  const maxStart = Math.max(0, items.length - 2);

  useEffect(() => {
    setStartIdx(0);
  }, [serviceSlug]);

  useEffect(() => {
    if (railRef.current) {
      railRef.current.style.setProperty("--proof-index", String(startIdx));
    }
  }, [startIdx]);

  useEffect(() => {
    if (!isScrollDriven) return;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) return;

    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const maxScroll = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const raw = -track.getBoundingClientRect().top / maxScroll;
      const p = Math.max(0, Math.min(1, raw));

      if (progRef.current) {
        progRef.current.style.width = `${Math.max(18, p * 100)}%`;
      }

      const nextIdx = Math.min(maxStart, Math.round(p * maxStart));
      setStartIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [isScrollDriven, maxStart]);

  if (items.length === 0) return null;

  return (
    <section
      ref={ref}
      className={styles.section}
      aria-label="Proof and related insights"
    >
      <div
        ref={trackRef}
        className={isScrollDriven ? styles.scrollTrack : undefined}
      >
        <div
          ref={stageRef}
          className={isScrollDriven ? styles.stickyStage : undefined}
        >
          <div className={styles.surface}>
            <div className={styles.inner}>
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
                          <span className={styles.typeLabel}>
                            {item.typeLabel}
                          </span>
                          <h3 className={styles.cardTitle}>{item.title}</h3>
                          <span className={styles.ctaRow}>
                            {item.ctaLabel}
                            <ArrowRight
                              size={15}
                              className={styles.ctaArrow}
                            />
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
                              isFeatured
                                ? styles.cardFeatured
                                : styles.cardLight
                            } ${
                              isInView
                                ? styles.cardInView
                                : styles.cardOutOfView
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
                                <span className={styles.tagPill}>
                                  {item.tag}
                                </span>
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
                                <ArrowRight
                                  size={15}
                                  className={styles.ctaArrow}
                                />
                              </span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {isScrollDriven && (
                <div className={styles.progressTrack} aria-hidden="true">
                  <span ref={progRef} className={styles.progressBar} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
