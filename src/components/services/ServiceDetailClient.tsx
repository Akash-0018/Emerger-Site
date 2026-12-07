"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { BottomCtaBanner } from "@/components/common/BottomCtaBanner";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useReveal } from "@/hooks/useReveal";
import { useStickyHorizontalRail } from "@/hooks/useStickyHorizontalRail";
import type { ServiceDetailData } from "@/types/service";
import styles from "./ServiceDetailClient.module.scss";

interface ServiceDetailClientProps {
  service: ServiceDetailData;
}

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: valueRef, visible: valueVisible } = useReveal<HTMLElement>(0.02);
  const { ref: erpRef, visible: erpVisible } = useReveal<HTMLDivElement>(0.08);

  const isCarousel = service.valuePillars.length > 3;
  const {
    trackRef,
    stageRef,
    viewportRef,
    railRef,
    progRef,
    isDragging,
  } = useStickyHorizontalRail({
    enabled: isCarousel,
    grabbingClassName: styles.isDragging,
  });

  const openContact = () => setContactOpen(true);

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
                  heroVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <img
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  className={styles.heroImage}
                />
              </div>
            </div>
          </div>
        </section>

        <section ref={valueRef} className={styles.valueSection}>
          {isCarousel ? (
            <div ref={trackRef} className={styles.stickyTrack}>
              <div ref={stageRef} className={styles.stickyStage}>
                <div className={styles.valueInner}>
                  <div
                    className={`${styles.valueHeader} ${
                      valueVisible ? styles.revealVisible : styles.revealHidden
                    }`}
                  >
                    <h2 className={styles.valueHeading}>
                      <span className={styles.headingBlueWithBar}>
                        <span className={styles.headingTopBar} aria-hidden="true" />
                        {service.valueSectionPrefix}
                      </span>{" "}
                      {service.valueSectionSuffix}
                    </h2>
                  </div>
                  <div ref={viewportRef} className={styles.carouselViewport}>
                    <div
                      ref={railRef}
                      className={`${styles.valueCarouselRail} ${
                        isDragging ? styles.isDragging : ""
                      }`}
                    >
                      {service.valuePillars.map((pillar, idx) => (
                        <article
                          key={pillar.num}
                          className={`${styles.valueCard} ${
                            styles.valueCardSlide
                          } ${
                            valueVisible
                              ? styles.revealVisible
                              : styles.revealHidden
                          } ${styles[`delay${Math.min(idx, 2)}`] ?? ""}`}
                        >
                          <span className={styles.cardTopAccent} aria-hidden="true" />
                          <span className={styles.pillarNum} aria-hidden="true">
                            {pillar.num}
                          </span>

                          <div className={styles.pillarBody}>
                            <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                            <p className={styles.pillarDesc}>
                              {pillar.description}
                            </p>
                          </div>

                          <div className={styles.pillarFooter}>
                            <button
                              type="button"
                              onClick={openContact}
                              aria-label={`Learn more about ${pillar.title}`}
                              className={styles.pillarBtn}
                            >
                              <ArrowUpRight size={16} />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className={styles.progressRow}>
                    <div className={styles.progressTrack} aria-hidden="true">
                      <span ref={progRef} className={styles.progressFill} />
                    </div>
                    <span className={styles.progressHint}>
                      Scroll or drag to explore
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.valueInner}>
              <div
                className={`${styles.valueHeader} ${
                  valueVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <h2 className={styles.valueHeading}>
                  <span className={styles.headingBlueWithBar}>
                    <span className={styles.headingTopBar} aria-hidden="true" />
                    {service.valueSectionPrefix}
                  </span>{" "}
                  {service.valueSectionSuffix}
                </h2>
              </div>

              <div className={styles.valueGrid}>
                {service.valuePillars.map((pillar, idx) => (
                  <article
                    key={pillar.num}
                    className={`${styles.valueCard} ${
                      valueVisible ? styles.revealVisible : styles.revealHidden
                    } ${styles[`delay${Math.min(idx, 2)}`] ?? ""}`}
                  >
                    <span className={styles.cardTopAccent} aria-hidden="true" />
                    <span className={styles.pillarNum} aria-hidden="true">
                      {pillar.num}
                    </span>

                    <div className={styles.pillarBody}>
                      <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                      <p className={styles.pillarDesc}>{pillar.description}</p>
                    </div>

                    <div className={styles.pillarFooter}>
                      <button
                        type="button"
                        onClick={openContact}
                        aria-label={`Learn more about ${pillar.title}`}
                        className={styles.pillarBtn}
                      >
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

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
                  {service.erpPlatforms.partners.map((partner) => (
                    <div key={partner.name} className={styles.erpLogoCard}>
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
