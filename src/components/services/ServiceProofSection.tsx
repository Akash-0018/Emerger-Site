"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProofCardItem } from "@/types/insight";
import { useReveal } from "@/hooks/useReveal";
import styles from "./ServiceProofSection.module.scss";

interface ServiceProofSectionProps {
  serviceSlug: string;
  items: ProofCardItem[];
}

interface ProofCardProps {
  item: ProofCardItem;
  className: string;
}

function ProofCard({ item, className }: ProofCardProps) {
  return (
    <Link href={item.href} className={className}>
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
        <span className={styles.headerLabel}>{item.headerLabel}</span>
      </div>

      {item.thumbnailUrl && (
        <div className={styles.cardThumbWrap}>
          <img
            src={item.thumbnailUrl}
            alt={item.thumbnailAlt || item.title}
            className={styles.cardThumb}
          />
        </div>
      )}

      <div className={styles.cardBody}>
        <span className={styles.typeLabel}>{item.typeLabel}</span>
        <h3 className={styles.cardTitle}>{item.title}</h3>
        <span className={styles.ctaRow}>
          {item.ctaLabel}
          <ArrowRight size={15} className={styles.ctaArrow} />
        </span>
      </div>
    </Link>
  );
}

export function ServiceProofSection({
  serviceSlug,
  items,
}: ServiceProofSectionProps) {
  const [startIdx, setStartIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { ref, visible } = useReveal<HTMLElement>(0.1, false);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLElement>(null);

  const isSingle = items.length === 1;
  const hasScrollGallery = items.length > 2;

  useEffect(() => {
    setStartIdx(0);
  }, [serviceSlug]);

  useEffect(() => {
    if (railRef.current) {
      railRef.current.style.setProperty("--proof-index", String(startIdx));
    }
  }, [startIdx]);

  useEffect(() => {
    const syncViewport = () => setIsMobile(window.innerWidth < 768);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    if (!hasScrollGallery) return;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    const updateFromScroll = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 1);
      const visibleCount = window.innerWidth < 768 ? 1 : 2;
      const maxStart = Math.max(0, items.length - visibleCount);
      const totalPages = Math.max(1, Math.ceil(items.length / visibleCount));
      const page = Math.min(
        totalPages - 1,
        Math.floor(p * (totalPages - 0.0001))
      );
      const nextIdx = Math.min(maxStart, page * visibleCount);
      setStartIdx((prev) => (prev === nextIdx ? prev : nextIdx));
      if (progRef.current) {
        const pct = 18 + p * 82;
        progRef.current.style.width = `${pct.toFixed(1)}%`;
      }
    };

    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll);
    updateFromScroll();

    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [hasScrollGallery, items.length]);

  if (items.length === 0) return null;

  const visibleCount = isMobile ? 1 : 2;

  const content = (
    <div className={styles.surface}>
      <div className={styles.inner}>
        <div
          className={`${styles.layout} ${isSingle ? styles.layoutSingle : ""}`}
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
                <ProofCard
                  key={item.id}
                  item={item}
                  className={`${styles.card} ${styles.cardFeatured} ${
                    visible ? styles.visible : styles.hidden
                  }`}
                />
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
                  const isInView = idx >= startIdx && idx < startIdx + visibleCount;
                  return (
                    <ProofCard
                      key={item.id}
                      item={item}
                      className={`${styles.card} ${styles.cardSlide} ${
                        isFeatured ? styles.cardFeatured : styles.cardLight
                      } ${
                        isInView ? styles.cardInView : styles.cardOutOfView
                      }`}
                    />
                  );
                })}
              </div>

              {hasScrollGallery && (
                <div className={styles.progressTrack} aria-hidden="true">
                  <i ref={progRef} className={styles.progressBar} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <section
      ref={ref}
      className={styles.section}
      aria-label="Proof and related insights"
    >
      {hasScrollGallery ? (
        <div ref={trackRef} className={styles.scrollTrack}>
          <div ref={stageRef} className={styles.stickyStage}>
            {content}
          </div>
        </div>
      ) : (
        content
      )}
    </section>
  );
}
