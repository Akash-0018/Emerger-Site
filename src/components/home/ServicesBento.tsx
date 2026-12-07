"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Cloud,
  Code2,
  GitFork,
  LineChart,
  User,
} from "lucide-react";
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
      return <BarChart3 size={20} />;
    case "analytics":
      return <LineChart size={20} />;
    case "cloud":
      return <Cloud size={20} />;
    case "code":
      return <Code2 size={20} />;
    case "erp":
      return <GitFork size={20} />;
    case "staffing":
      return <User size={20} />;
  }
}

export function ServicesBento({ onOpenContact }: { onOpenContact: () => void }) {
  const { ref, visible } = useReveal<HTMLElement>(0.14);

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
            const cardClassName = `${styles.card} ${
              service.wide ? styles.cardWide : ""
            } ${visible ? `${styles.cardVisible} ${CARD_DELAYS[idx]}` : styles.cardHidden}`;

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

                {service.num === "01" && (
                  <div className={styles.chartWrap}>
                    <div className={styles.chartRing} />
                    {CHART_BARS.map((barCls, i) => (
                      <span key={i} className={`${styles.chartBar} ${barCls}`} />
                    ))}
                  </div>
                )}

                <div className={styles.bottomRow}>
                  <div>
                    <span className={styles.cardNum}>{service.num}</span>
                    <h3 className={styles.cardTitle}>{service.title}</h3>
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
