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
  if (num === "01") {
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

  if (num === "02") {
    return (
      <div className={styles.motifWrap} aria-hidden="true">
        <svg viewBox="0 0 190 150" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="motifGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c7dcff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#eef4ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="130" r="105" className={styles.motifStrokeSoft} strokeWidth="1" />
          <path
            d="M28 134C54 128 68 96 96 98C122 100 138 62 172 48V150H28V134Z"
            fill="url(#motifGrad2)"
          />
          <path
            d="M28 134C54 128 68 96 96 98C122 100 138 62 172 48"
            className={styles.motifStroke}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="96" cy="98" r="4.5" className={styles.motifNode} strokeWidth="1.5" />
          <circle cx="172" cy="48" r="5" className={styles.motifNode} strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (num === "03") {
    return (
      <div className={styles.motifWrap} aria-hidden="true">
        <svg viewBox="0 0 190 150" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="motifGrad3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4e4ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#f4f8ff" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="130" r="105" className={styles.motifStrokeSoft} strokeWidth="1" />
          <rect x="64" y="54" width="96" height="22" rx="7" fill="url(#motifGrad3)" className={styles.motifStroke} strokeWidth="1.2" />
          <rect x="64" y="82" width="96" height="22" rx="7" fill="url(#motifGrad3)" className={styles.motifStroke} strokeWidth="1.2" />
          <rect x="64" y="110" width="96" height="22" rx="7" fill="url(#motifGrad3)" className={styles.motifStroke} strokeWidth="1.2" />
          <circle cx="78" cy="65" r="2.5" className={styles.motifNode} />
          <circle cx="78" cy="93" r="2.5" className={styles.motifNode} />
          <circle cx="78" cy="121" r="2.5" className={styles.motifNode} />
          <line x1="90" y1="65" x2="142" y2="65" className={styles.motifStroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="90" y1="93" x2="130" y2="93" className={styles.motifStroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="90" y1="121" x2="136" y2="121" className={styles.motifStroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (num === "04") {
    return (
      <div className={styles.motifWrap} aria-hidden="true">
        <svg viewBox="0 0 190 150" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="motifGrad4" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4e4ff" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#f4f8ff" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="130" r="105" className={styles.motifStrokeSoft} strokeWidth="1" />
          <rect x="86" y="54" width="66" height="58" rx="11" fill="url(#motifGrad4)" className={styles.motifStrokeSoft} strokeWidth="1" />
          <rect x="104" y="72" width="68" height="60" rx="11" fill="url(#motifGrad4)" className={styles.motifStroke} strokeWidth="1.2" />
          <line x1="118" y1="90" x2="156" y2="90" className={styles.motifStroke} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="118" y1="102" x2="144" y2="102" className={styles.motifStrokeSoft} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (num === "05") {
    return (
      <div className={styles.motifWrap} aria-hidden="true">
        <svg viewBox="0 0 190 150" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="motifGrad5" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4e4ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#f4f8ff" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="130" r="105" className={styles.motifStrokeSoft} strokeWidth="1" />
          <rect x="64" y="54" width="44" height="36" rx="8" fill="url(#motifGrad5)" className={styles.motifStroke} strokeWidth="1.2" />
          <rect x="116" y="54" width="44" height="36" rx="8" fill="url(#motifGrad5)" className={styles.motifStroke} strokeWidth="1.2" />
          <rect x="64" y="98" width="44" height="36" rx="8" fill="url(#motifGrad5)" className={styles.motifStroke} strokeWidth="1.2" />
          <rect x="116" y="98" width="44" height="36" rx="8" fill="url(#motifGrad5)" className={styles.motifStroke} strokeWidth="1.2" />
          <line x1="74" y1="68" x2="98" y2="68" className={styles.motifStroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="68" x2="146" y2="68" className={styles.motifStroke} strokeWidth="2" strokeLinecap="round" />
          <circle cx="86" cy="116" r="6" className={styles.motifNode} strokeWidth="1.2" />
          <circle cx="138" cy="116" r="6" className={styles.motifNode} strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className={styles.motifWrap} aria-hidden="true">
      <svg viewBox="0 0 190 150" fill="none" className="h-full w-full">
        <circle cx="145" cy="120" r="105" className={styles.motifStrokeSoft} strokeWidth="1" />
        <circle cx="145" cy="120" r="74" className={styles.motifStrokeSoft} strokeWidth="1" />
        <circle cx="145" cy="120" r="44" className={styles.motifStroke} strokeWidth="1" />
      </svg>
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
                      <img
                        src="/media/staffing-avatars.svg"
                        alt=""
                        aria-hidden="true"
                        className={styles.avatarsImg}
                      />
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
