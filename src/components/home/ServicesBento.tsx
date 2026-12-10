"use client";

import Link from "next/link";
import { ArrowUpRight, LineChart } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./ServicesBento.module.scss";

const CARD_DELAYS = [
  styles.d0,
  styles.d1,
  styles.d2,
  styles.d3,
  styles.d4,
  styles.d5,
];

const CHART_BARS = [styles.b0, styles.b1, styles.b2, styles.b3, styles.b4];

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "database":
      return (
        <img
          src="/media/service-icon-data.svg"
          alt=""
          aria-hidden="true"
          className={styles.iconImg}
        />
      );
    case "analytics":
      return <LineChart size={20} />;
    case "cloud":
      return (
        <img
          src="/media/service-icon-cloud.svg"
          alt=""
          aria-hidden="true"
          className={styles.iconImg}
        />
      );
    case "code":
      return (
        <img
          src="/media/service-icon-app-erp.svg"
          alt=""
          aria-hidden="true"
          className={styles.iconImg}
        />
      );
    case "erp":
      return (
        <img
          src="/media/service-icon-erp.svg"
          alt=""
          aria-hidden="true"
          className={styles.iconImg}
        />
      );
    case "staffing":
      return (
        <img
          src="/media/service-icon-staffing.svg"
          alt=""
          aria-hidden="true"
          className={styles.iconImg}
        />
      );
  }
}

function ServiceBgMotif({ num }: { num: string }) {
  if (num !== "01") return null;

  return (
    <div className={styles.chartWrap}>
      <div className={styles.chartRing} />
      <div className={styles.chartRingInner} />
      {CHART_BARS.map((barCls, i) => (
        <span key={i} className={`${styles.chartBar} ${barCls}`} />
      ))}
    </div>
  );
}

const SERVICE_TITLE_LINES: Record<string, string> = {
  "01": "Data & Intelligence\nEngineering",
  "02": "Advanced\nAnalytics",
  "03": "Cloud & Managed\nServices",
  "04": "Application\nEngineering",
  "05": "Enterprise Resource\nPlanning (ERP)",
  "06": "Technology\nStaffing",
};

export function ServicesBento({ onOpenContact }: { onOpenContact: () => void }) {
  const { ref, visible } = useReveal<HTMLElement>(0.08, false);

  return (
    <section id="services" ref={ref} className={styles.section}>
      <div className={styles.inner}>
        <div
          className={`${styles.header} ${
            visible ? styles.headerVisible : styles.headerHidden
          }`}
        >
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowBar} />
            Our Services
          </div>
          <h2 className={styles.heading}>
            <span className={styles.headingBlue}>Engineering</span> Intelligent
            Digital Solutions
          </h2>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service, idx) => {
            const hiddenCls =
              idx < 3 ? styles.cardHiddenRight : styles.cardHiddenLeft;
            const cardClassName = `${styles.card} ${
              service.wide ? styles.cardWide : ""
            } ${visible ? `${styles.cardVisible} ${CARD_DELAYS[idx]}` : hiddenCls}`;

            const cardContent = (
              <>
                <div className={styles.topAccent} />

                <div className={styles.topRow}>
                  <div className={styles.iconBadge}>
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className={styles.arrowBadge}>
                    <ArrowUpRight size={16} className={styles.arrowSvg} />
                  </span>
                </div>

                <ServiceBgMotif num={service.num} />

                <div className={styles.bottomRow}>
                  <div>
                    <span className={styles.cardNum}>{service.num}</span>
                    <h3 className={styles.cardTitle}>
                      {SERVICE_TITLE_LINES[service.num] ?? service.title}
                    </h3>
                  </div>

                  {service.num === "06" && (
                    <div className={styles.avatars}>
                      {["A", "B", "C", "D", "+"].map((letter) => (
                        <span key={letter} className={styles.avatar}>
                          {letter}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </>
            );

            if (service.href.startsWith("/")) {
              return (
                <Link key={service.num} href={service.href} className={cardClassName}>
                  {cardContent}
                </Link>
              );
            }

            return (
              <button
                key={service.num}
                type="button"
                onClick={onOpenContact}
                className={cardClassName}
              >
                {cardContent}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
