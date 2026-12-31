"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { BottomCtaBanner } from "@/components/common/BottomCtaBanner";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ServiceProofSection } from "@/components/services/ServiceProofSection";
import type { ProofCardItem } from "@/types/insight";
import { useReveal } from "@/hooks/useReveal";
import { useStickyHorizontalRail } from "@/hooks/useStickyHorizontalRail";
import type { ServiceDetailData } from "@/types/service";
import styles from "./ServiceDetailClient.module.scss";

interface ServiceDetailClientProps {
  service: ServiceDetailData;
  proofItems: ProofCardItem[];
}

const SHOW_MORE_CHAR_THRESHOLD = 175;
const SERVICES_WITHOUT_PILLAR_FOOTER = new Set([
  "erp-services",
  "cloud-platform-services",
  "cloud-security-governance",
  "infrastructure-services",
]);

function formatPillarTitle(title: string): string {
  if (title.includes("\n")) return title;
  return title.replace(" & ", " &\n");
}

export function ServiceDetailClient({
  service,
  proofItems,
}: ServiceDetailClientProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const [expandedPillars, setExpandedPillars] = useState<Record<string, boolean>>({});
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.08, false);
  const { ref: valueRef, visible: valueVisible } = useReveal<HTMLDivElement>(0.18, false);
  const { ref: erpRef, visible: erpVisible } = useReveal<HTMLDivElement>(0.12, true);

  const isCarousel = service.valuePillars.length > 3;
  const hidePillarFooter = SERVICES_WITHOUT_PILLAR_FOOTER.has(service.slug);
  const hasExpandablePillars =
    !hidePillarFooter &&
    service.valuePillars.some(
      (pillar) => pillar.description.length > SHOW_MORE_CHAR_THRESHOLD
    );
  const { trackRef, stageRef, viewportRef, railRef, isDragging } =
    useStickyHorizontalRail({
      enabled: isCarousel,
      grabbingClassName: styles.isDragging,
    });

  const openContact = () => setContactOpen(true);
  const toggleActivePillar = (num: string) =>
    setActivePillar((prev) => (prev === num ? null : num));
  const toggleExpandPillar = (num: string) =>
    setExpandedPillars((prev) => ({ ...prev, [num]: !prev[num] }));

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        <section ref={heroRef} className={styles.heroSection}>
          <div className={styles.heroCard}>
            <div className={styles.heroGrid}>
              <div
                className={`${styles.heroContent} ${
                  heroVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <span className={styles.badge}>
                  <span className={styles.badgeBar} aria-hidden="true" />
                  {service.badge}
                </span>

                <h1 className={styles.heroHeading}>
                  {service.titlePrefix}{" "}
                  <span className={styles.headingBlue}>
                    {service.titleHighlight}
                  </span>
                  {service.titleSuffix ? ` ${service.titleSuffix}` : ""}
                </h1>

                <p className={styles.heroDesc}>{service.description}</p>
              </div>

              <div
                className={`${styles.heroVisualWrap} ${
                  service.heroVideo ? styles.heroVisualVideo : ""
                } ${
                  heroVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <div className={styles.heroImageInner}>
                  {service.heroVideo ? (
                    <video
                      src={service.heroVideo}
                      poster={service.heroImage}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      aria-label={service.heroImageAlt}
                      className={styles.heroVideo}
                    />
                  ) : (
                    <img
                      src={service.heroImage}
                      alt={service.heroImageAlt}
                      className={styles.heroImage}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className={`${styles.valueSection} ${
            isCarousel ? styles.valueSectionCarousel : ""
          }`}
        >
          <div
            ref={isCarousel ? trackRef : undefined}
            className={isCarousel ? styles.stickyTrack : undefined}
          >
            <div
              ref={isCarousel ? stageRef : undefined}
              className={isCarousel ? styles.stickyStage : undefined}
            >
              <div ref={valueRef} className={styles.valueInner}>
                <div
                  className={`${styles.valueHeader} ${
                    valueVisible ? styles.revealVisible : styles.revealHidden
                  }`}
                >
                  <h2 className={styles.valueHeading}>
                    <span className={styles.headingBlueWithBar}>
                      <span
                        className={styles.headingTopBar}
                        aria-hidden="true"
                      />
                      {service.valueSectionPrefix}
                    </span>{" "}
                    {service.valueSectionSuffix}
                  </h2>
                </div>

                <div
                  ref={isCarousel ? viewportRef : undefined}
                  className={isCarousel ? styles.carouselViewport : undefined}
                >
                  <div
                    ref={isCarousel ? railRef : undefined}
                    className={
                      isCarousel
                        ? `${styles.valueCarouselRail} ${
                            hasExpandablePillars
                              ? styles.valueCarouselRailExpandable
                              : ""
                          } ${isDragging ? styles.isDragging : ""}`
                        : `${styles.valueGrid} ${
                            hasExpandablePillars ? styles.valueGridExpandable : ""
                          }`
                    }
                  >
                    {service.valuePillars.map((pillar, idx) => {
                      const canExpand =
                        !hidePillarFooter &&
                        pillar.description.length > SHOW_MORE_CHAR_THRESHOLD;
                      const isExpanded =
                        Boolean(expandedPillars[pillar.num]) ||
                        hoveredPillar === pillar.num;

                      return (
                        <article
                          key={pillar.num}
                          onClick={() => toggleActivePillar(pillar.num)}
                          onMouseEnter={() => {
                            if (
                              canExpand &&
                              typeof window !== "undefined" &&
                              window.innerWidth >= 1024
                            ) {
                              setHoveredPillar(pillar.num);
                            }
                          }}
                          onMouseLeave={() => {
                            if (hoveredPillar === pillar.num) {
                              setHoveredPillar(null);
                            }
                          }}
                          className={`${styles.valueCard} ${
                            isCarousel ? styles.valueCardSlide : ""
                          } ${
                            isExpanded ? styles.valueCardExpanded : ""
                          } ${
                            valueVisible
                              ? styles.revealVisible
                              : styles.revealHidden
                          } ${
                            activePillar === pillar.num
                              ? styles.valueCardActive
                              : ""
                          } ${styles[`delay${Math.min(idx, 4)}`] ?? ""}`}
                        >
                          <span
                            className={styles.cardTopAccent}
                            aria-hidden="true"
                          />
                          <span className={styles.pillarNum} aria-hidden="true">
                            {pillar.num}
                          </span>

                          <div className={styles.pillarBody}>
                            <h3 className={styles.pillarTitle}>
                              {formatPillarTitle(pillar.title)}
                            </h3>
                            <p
                              className={`${styles.pillarDesc} ${
                                canExpand && !isExpanded
                                  ? styles.pillarDescClamped
                                  : ""
                              }`}
                            >
                              {pillar.description}
                            </p>
                          </div>

                          {!hidePillarFooter && (
                            <div className={styles.pillarFooter}>
                              {canExpand ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (
                                      hoveredPillar === pillar.num &&
                                      !expandedPillars[pillar.num]
                                    ) {
                                      setHoveredPillar(null);
                                    } else {
                                      toggleExpandPillar(pillar.num);
                                    }
                                  }}
                                  aria-expanded={isExpanded}
                                  aria-label={
                                    isExpanded
                                      ? `Show less about ${pillar.title}`
                                      : `Show more about ${pillar.title}`
                                  }
                                  className={`${styles.pillarBtn} ${
                                    isExpanded ? styles.pillarBtnExpanded : ""
                                  }`}
                                >
                                  <ArrowDown size={16} aria-hidden="true" />
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleActivePillar(pillar.num);
                                  }}
                                  aria-label={`Highlight ${pillar.title}`}
                                  className={styles.pillarBtn}
                                >
                                  <ArrowDown size={16} aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {service.erpPlatforms && (
            <div className={styles.valueInner}>
              <div
                ref={erpRef}
                className={`${styles.erpPlatformsSection} ${
                  erpVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <p className={styles.erpIntro}>
                  <span className={styles.erpIntroBlueWrap}>
                    <span className={styles.headingTopBar} aria-hidden="true" />
                    {service.erpPlatforms.introBlue}
                  </span>{" "}
                  <strong className={styles.erpIntroBold}>
                    {service.erpPlatforms.introBold}
                  </strong>{" "}
                  {service.erpPlatforms.introRest}
                </p>

                <div className={styles.erpLogoGrid}>
                  {service.erpPlatforms.partners.map((partner, idx) => (
                    <div
                      key={partner.name}
                      className={`${styles.erpLogoCard} ${
                        erpVisible ? styles.revealVisible : styles.revealHidden
                      } ${styles[`delay${Math.min(idx, 4)}`] ?? ""}`}
                    >
                      <span className={styles.cardTopAccent} aria-hidden="true" />
                      <img
                        src={partner.src}
                        alt={partner.name}
                        className={styles.erpLogoImg}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        <ServiceProofSection serviceSlug={service.slug} items={proofItems} />

        <BottomCtaBanner
          onOpenContact={openContact}
          eyebrow={service.ctaEyebrow}
          headingPrefix={service.ctaTitlePrefix}
          headingHighlight={service.ctaTitleHighlight}
          headingSuffix={service.ctaTitleSuffix}
          lead={null}
          ctaLabel={service.ctaButtonLabel}
          showSecondaryCta={false}
          orbitVariant="contact"
        />

        <Footer onOpenContact={openContact} />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
