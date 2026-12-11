"use client";

import { useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Database,
  Layers,
  Lock,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Truck,
  Warehouse,
} from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { BottomCtaBanner } from "@/components/common/BottomCtaBanner";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { useReveal } from "@/hooks/useReveal";
import { useStickyVerticalList } from "@/hooks/useStickyVerticalList";
import type { IndustryDetailData } from "@/types/industry";
import styles from "./IndustryDetailClient.module.scss";

interface IndustryDetailClientProps {
  industry: IndustryDetailData;
}

const CHART_BAR_CLASSES = [
  styles.bar1,
  styles.bar2,
  styles.bar3,
  styles.bar4,
  styles.bar5,
  styles.bar6,
  styles.bar7,
  styles.bar8,
];

function renderTopDiagramIcon(slug: string) {
  switch (slug) {
    case "supply-chain":
      return <Warehouse size={18} />;
    case "retail":
      return <ShoppingBag size={18} />;
    case "healthcare":
      return <ShieldCheck size={18} />;
    case "banking-financial-services":
      return <ShieldCheck size={18} />;
    case "telecom-media":
      return <Radio size={18} />;
    default:
      return <BarChart3 size={18} />;
  }
}

function renderMidDiagramIcon(slug: string) {
  switch (slug) {
    case "banking-financial-services":
      return <CreditCard size={18} />;
    case "supply-chain":
      return <Layers size={18} />;
    default:
      return <Database size={18} />;
  }
}

export function IndustryDetailClient({ industry }: IndustryDetailClientProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const [hoveredCapIdx, setHoveredCapIdx] = useState<number | null>(null);
  const [activeCapIdx, setActiveCapIdx] = useState<number | null>(null);
  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05, false);
  const { ref: capRef, visible: capVisible } = useReveal<HTMLElement>(0.04, false);
  const syncedCapIdx = hoveredCapIdx ?? activeCapIdx;

  const hasOverflowCaps = industry.capabilities.length > 4;
  const { trackRef, stageRef, viewportRef, railRef, atEnd } =
    useStickyVerticalList({ enabled: hasOverflowCaps, visibleCount: 4 });

  const openContact = () => setContactOpen(true);

  const isMidRight =
    industry.slug === "manufacturing" ||
    industry.slug === "retail" ||
    industry.slug === "banking-financial-services";

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        <section ref={heroRef} className={styles.heroSection}>
          <div
            className={`${styles.heroBannerWrap} ${
              heroVisible ? styles.heroBannerVisible : styles.heroBannerHidden
            }`}
          >
            <img
              src={industry.heroImage}
              alt={industry.heroImageAlt}
              className={styles.heroImage}
            />
            <div className={styles.heroFade} aria-hidden="true" />
          </div>

          <div
            className={`${styles.heroTextWrap} ${
              heroVisible ? styles.revealVisible : styles.revealHidden
            } ${styles.delay1}`}
          >
            <span className={styles.badge}>
              <span className={styles.badgeBar} aria-hidden="true" />
              {industry.badge}
            </span>

            <h1 className={styles.heroHeading}>
              {industry.titlePrefix}{" "}
              <span className={styles.headingBlue}>
                {industry.titleHighlight}
              </span>
            </h1>

            <p className={styles.heroDesc}>{industry.description}</p>
          </div>
        </section>

        <section ref={capRef} className={styles.capSection}>
          <div
            ref={trackRef}
            className={
              hasOverflowCaps
                ? `${styles.capStickyTrack} ${
                    industry.capabilities.length >= 7
                      ? styles.capTrack7
                      : styles.capTrack6
                  }`
                : undefined
            }
          >
            <div
              ref={stageRef}
              className={hasOverflowCaps ? styles.capStickyStage : undefined}
            >
              <div className={styles.capContainer}>
                <div className={styles.capCard}>
                  <div
                    className={`${styles.capHeader} ${
                      capVisible ? styles.revealVisible : styles.revealHidden
                    }`}
                  >
                    <span className={styles.badge}>
                      <span className={styles.badgeBar} aria-hidden="true" />
                      {industry.capabilitiesEyebrow}
                    </span>

                    <h2 className={styles.capHeading}>
                      {industry.capabilitiesTitlePrefix}{" "}
                      <span className={styles.headingBlue}>
                        {industry.capabilitiesTitleHighlight}
                      </span>
                    </h2>
                  </div>

                  <div className={styles.capGrid}>
                    <div className={styles.capListCol}>
                      <div
                        ref={viewportRef}
                        className={
                          hasOverflowCaps
                            ? `${styles.capListViewport} ${
                                !atEnd ? styles.capViewportFaded : ""
                              }`
                            : undefined
                        }
                      >
                        <div
                          ref={railRef}
                          className={
                            hasOverflowCaps
                              ? styles.capListRail
                              : styles.capList
                          }
                        >
                          {industry.capabilities.map((item, idx) => (
                            <div
                              key={item.num}
                              onMouseEnter={() => setHoveredCapIdx(idx)}
                              onMouseLeave={() => setHoveredCapIdx(null)}
                              onClick={() =>
                                setActiveCapIdx((prev) =>
                                  prev === idx ? null : idx
                                )
                              }
                              className={`${styles.capRow} ${
                                activeCapIdx === idx ? styles.capRowActive : ""
                              } ${
                                capVisible
                                  ? styles.revealVisible
                                  : styles.revealHidden
                              } ${styles[`delay${Math.min(idx, 3)}`] ?? ""}`}
                            >
                              <span className={styles.capNum} aria-hidden="true">
                                {item.num}
                              </span>
                              <div className={styles.capRowBody}>
                                <h3 className={styles.capRowTitle}>
                                  {item.title}
                                </h3>
                                <p className={styles.capRowDesc}>
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div
                        className={`${styles.scrollCue} ${
                          !hasOverflowCaps || atEnd ? styles.scrollCueHidden : ""
                        }`}
                        aria-hidden={!hasOverflowCaps || atEnd}
                      >
                        <span>Scroll for more</span>
                        <ChevronDown size={14} />
                      </div>
                    </div>

                    <div className={styles.diagramWrap}>
                      <div
                        className={`${styles.sCurveFrame} ${
                          isMidRight ? styles.sCurveMidRight : styles.sCurveMidLeft
                        }`}
                      >
                        <img
                          src="/media/industry-s-curve-bg.png"
                          alt=""
                          aria-hidden="true"
                          className={`${styles.sCurveBg} ${
                            isMidRight ? styles.sCurveBgMirrored : ""
                          } ${
                            capVisible
                              ? styles.sCurveBgVisible
                              : styles.sCurveBgHidden
                          }`}
                        />

                        {industry.diagram.cardImages ? (
                          <>
                            <img
                              src={industry.diagram.cardImages.top}
                              alt={industry.diagram.topCard.title}
                              className={`${styles.diagImgCard} ${
                                styles.diagTopImgCard
                              } ${
                                capVisible
                                  ? styles.diagEnterVisible
                                  : styles.diagEnterTopHidden
                              } ${
                                syncedCapIdx === 0 ? styles.diagCardSynced : ""
                              }`}
                            />
                            <img
                              src={industry.diagram.cardImages.middle}
                              alt={industry.diagram.middleCard.title}
                              className={`${styles.diagImgCard} ${
                                styles.diagMidImgCard
                              } ${
                                capVisible
                                  ? styles.diagEnterVisible
                                  : isMidRight
                                    ? styles.diagEnterRightHidden
                                    : styles.diagEnterLeftHidden
                              } ${
                                syncedCapIdx === 1 ? styles.diagCardSynced : ""
                              }`}
                            />
                            <img
                              src={industry.diagram.cardImages.bottom}
                              alt={industry.diagram.bottomCard.title}
                              className={`${styles.diagImgCard} ${
                                styles.diagBotImgCard
                              } ${
                                capVisible
                                  ? styles.diagEnterVisible
                                  : styles.diagEnterBotHidden
                              } ${
                                syncedCapIdx === 2 ? styles.diagCardSynced : ""
                              }`}
                            />
                          </>
                        ) : (
                          <>
                            <div className={`${styles.diagCard} ${styles.diagTopCard}`}>
                              <div className={styles.diagHead}>
                                <span className={styles.diagIcon}>
                                  {renderTopDiagramIcon(industry.slug)}
                                </span>
                                <span className={styles.diagTitle}>
                                  {industry.diagram.topCard.title}
                                </span>
                              </div>
                              <ul className={styles.diagItemList}>
                                {industry.diagram.topCard.items.map((label, i) => (
                                  <li key={label} className={styles.diagItem}>
                                    {i === 0 ? (
                                      <Layers size={14} className={styles.diagMiniIcon} />
                                    ) : i === 1 ? (
                                      <Truck size={14} className={styles.diagMiniIcon} />
                                    ) : (
                                      <Lock size={14} className={styles.diagMiniIcon} />
                                    )}
                                    <span>{label}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className={`${styles.diagCard} ${styles.diagMidCard}`}>
                              <div className={styles.diagHead}>
                                <span className={styles.diagIcon}>
                                  {renderMidDiagramIcon(industry.slug)}
                                </span>
                                <span className={styles.diagTitle}>
                                  {industry.diagram.middleCard.title}
                                </span>
                              </div>
                              <div className={styles.midTilesRow}>
                                <span className={`${styles.midTile} ${styles.tileBlue}`}>
                                  <Database size={14} />
                                </span>
                                <span className={`${styles.midTile} ${styles.tileAmber}`}>
                                  <Sparkles size={14} />
                                </span>
                                <span className={`${styles.midTile} ${styles.tileSky}`}>
                                  <TrendingUp size={14} />
                                </span>
                                <span className={`${styles.midTile} ${styles.tileGreen}`}>
                                  <ShieldCheck size={14} />
                                </span>
                              </div>
                              <div className={styles.morePill}>
                                {industry.diagram.middleCard.moreLabel}
                              </div>
                            </div>

                            <div className={`${styles.diagCard} ${styles.diagBotCard}`}>
                              <div className={styles.diagHead}>
                                <span className={styles.diagIcon}>
                                  <BarChart3 size={18} />
                                </span>
                                <span className={styles.diagTitle}>
                                  {industry.diagram.bottomCard.title}
                                </span>
                              </div>

                              <div className={styles.miniChartBox} aria-hidden="true">
                                <div className={styles.miniChart}>
                                  {CHART_BAR_CLASSES.map((barCls) => (
                                    <span key={barCls} className={`${styles.chartBar} ${barCls}`} />
                                  ))}
                                </div>
                              </div>

                              <ul className={styles.diagCheckList}>
                                {industry.diagram.bottomCard.checks.map((check) => (
                                  <li key={check} className={styles.diagCheckItem}>
                                    <CheckCircle2 size={14} className={styles.checkIcon} />
                                    <span>{check}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <BottomCtaBanner
          onOpenContact={openContact}
          eyebrow={industry.ctaEyebrow}
          headingPrefix={industry.ctaTitlePrefix}
          headingHighlight={industry.ctaTitleHighlight}
          headingSuffix={industry.ctaTitleSuffix}
          lead={null}
          ctaLabel={industry.ctaButtonLabel}
          showSecondaryCta={false}
          orbitVariant="industries"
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
