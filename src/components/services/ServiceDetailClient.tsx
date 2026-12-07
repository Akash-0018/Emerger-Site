"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { BottomCtaBanner } from "@/components/common/BottomCtaBanner";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useReveal } from "@/hooks/useReveal";
import type { ServiceDetailData } from "@/types/service";
import styles from "./ServiceDetailClient.module.scss";

interface ServiceDetailClientProps {
  service: ServiceDetailData;
}

export function ServiceDetailClient({ service }: ServiceDetailClientProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const { ref: valueRef, visible: valueVisible } = useReveal<HTMLElement>(0.15);

  const openContact = () => setContactOpen(true);

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        <section className={styles.heroSection}>
          <div className={styles.heroCard}>
            <div className={styles.heroGrid}>
              <div className={styles.heroContent}>
                <span className={styles.badge}>
                  <span className={styles.badgeBar} aria-hidden="true" />
                  {service.badge}
                </span>

                <h1 className={styles.heroHeading}>
                  {service.titlePrefix}{" "}
                  <span className={styles.headingBlue}>
                    {service.titleHighlight}
                  </span>
                </h1>

                <p className={styles.heroDesc}>{service.description}</p>
              </div>

              <div className={styles.heroVisualWrap}>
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
                  } ${styles[`delay${idx}`] ?? ""}`}
                >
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
        </section>

        <BottomCtaBanner
          onOpenContact={openContact}
          eyebrow={service.ctaEyebrow}
          headingPrefix={service.ctaTitlePrefix}
          headingHighlight={service.ctaTitleHighlight}
          lead={null}
          ctaLabel={service.ctaButtonLabel}
          showSecondaryCta={false}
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
