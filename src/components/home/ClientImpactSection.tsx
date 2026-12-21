"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import styles from "./ClientImpactSection.module.scss";

interface ImpactItem {
  num: string;
  sector: string;
  label: string;
  metricTop: string;
  metricArrow?: string;
  metricBottom: string;
  metricCaption: string;
  quotePrefix: string;
  quoteHighlight: string;
  quoteSuffix: string;
  authorRole: string;
  authorCompany: string;
}

const IMPACT_ITEMS: ImpactItem[] = [
  {
    num: "01",
    sector: "SUPPLY CHAIN",
    label: "Data ingestion pipeline",
    metricTop: "Days",
    metricArrow: "→",
    metricBottom: "Hours",
    metricCaption: "Data availability",
    quotePrefix:
      "Emergere built a seamless ingestion pipeline that cut our data availability time ",
    quoteHighlight: "from days to hours,",
    quoteSuffix:
      " and it’s been a game-changer for our operations and leadership reporting.",
    authorRole: "Senior Director, Enterprise Data & Analytics",
    authorCompany: "US supply chain company",
  },
  {
    num: "02",
    sector: "HEALTHCARE",
    label: "Data quality framework",
    metricTop: "99.4%",
    metricBottom: "Trusted",
    metricCaption: "Clinical data accuracy",
    quotePrefix: "Their engineering team brought ",
    quoteHighlight: "consistent governance and automated quality checks",
    quoteSuffix:
      " across our patient and billing datasets without disrupting daily hospital workflows.",
    authorRole: "VP of Health Informatics",
    authorCompany: "Regional healthcare network",
  },
  {
    num: "03",
    sector: "FINTECH",
    label: "Specialist team",
    metricTop: "3×",
    metricBottom: "Faster",
    metricCaption: "Platform delivery pace",
    quotePrefix: "Emergere embedded ",
    quoteHighlight:
      "senior cloud and data engineers who contributed from week one,",
    quoteSuffix:
      " accelerating our core migration ahead of quarterly compliance milestones.",
    authorRole: "Head of Platform Engineering",
    authorCompany: "Enterprise fintech provider",
  },
  {
    num: "04",
    sector: "FORTUNE 500",
    label: "Proof-of-concept models",
    metricTop: "6 wks",
    metricBottom: "To Live",
    metricCaption: "From concept to pilot",
    quotePrefix: "They turned our AI roadmap into ",
    quoteHighlight: "auditable proof-of-concept models in six weeks,",
    quoteSuffix:
      " giving stakeholders clear confidence before scaling into production.",
    authorRole: "Director of AI & Analytics",
    authorCompany: "Fortune 500 manufacturer",
  },
];

export function ClientImpactSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState<"down" | "up">("down");
  const { ref, visible } = useReveal<HTMLDivElement>(0.08, false);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const activeIdxRef = useRef(0);

  const active = IMPACT_ITEMS[activeIdx] ?? IMPACT_ITEMS[0];

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const total = IMPACT_ITEMS.length;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    const onScroll = () => {
      if (window.innerWidth < 1024) return;
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 0.9999);
      const nextIdx = Math.min(total - 1, Math.floor(p * total));
      if (nextIdx !== activeIdxRef.current) {
        setDirection(nextIdx > activeIdxRef.current ? "down" : "up");
        setActiveIdx(nextIdx);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const selectSlide = (idx: number) => {
    if (idx === activeIdx) return;
    setDirection(idx > activeIdx ? "down" : "up");
    const track = trackRef.current;
    const stage = stageRef.current;
    if (track && stage && window.innerWidth >= 1024) {
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const targetP = (idx + 0.15) / IMPACT_ITEMS.length;
      window.scrollTo({
        top: trackTop + max * Math.min(0.98, targetP),
        behavior: "smooth",
      });
    } else {
      setActiveIdx(idx);
    }
  };

  return (
    <section id="client-impact" className={styles.section}>
      <div ref={trackRef} className={styles.stickyTrack}>
        <div ref={stageRef} className={styles.stickyStage}>
          <div ref={ref} className={styles.inner}>
            <div
              className={`${styles.header} ${
                visible ? styles.visible : styles.hidden
              }`}
            >
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowBar} aria-hidden="true" />
                Client Impact
              </div>
              <h2 className={styles.heading}>
                What changed for{" "}
                <span className={styles.headingBlue}>our clients.</span>
              </h2>
              <p className={styles.subtitle}>
                Four outcomes. In our clients’ own words.
              </p>
            </div>

            <div
              className={`${styles.showcaseCard} ${
                visible ? `${styles.visible} ${styles.delay1}` : styles.hidden
              }`}
            >
              <div className={styles.orbitDecor} aria-hidden="true" />
              <div
                key={active.num}
                className={`${styles.showcaseGrid} ${
                  direction === "down"
                    ? styles.slideFromBottom
                    : styles.slideFromTop
                }`}
              >
                <div className={styles.metricCol}>
                  <div className={styles.stepDots} aria-hidden="true">
                    {IMPACT_ITEMS.map((item, idx) => (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => selectSlide(idx)}
                        aria-label={`View outcome ${item.num}`}
                        className={`${styles.stepDot} ${
                          idx === activeIdx ? styles.stepDotActive : ""
                        }`}
                      />
                    ))}
                  </div>

                  <div className={styles.metricDisplay}>
                    <span className={styles.metricTop}>{active.metricTop}</span>
                    <span className={styles.metricBottomLine}>
                      {active.metricArrow && (
                        <span className={styles.metricArrow}>
                          {active.metricArrow}
                        </span>
                      )}
                      <span className={styles.metricBottom}>
                        {active.metricBottom}
                      </span>
                    </span>
                  </div>
                  <span className={styles.metricCaption}>
                    {active.metricCaption}
                  </span>
                </div>

                <div className={styles.quoteCol}>
                  <span className={styles.quoteMark} aria-hidden="true">
                    “
                  </span>
                  <blockquote className={styles.quoteText}>
                    {active.quotePrefix}
                    <span className={styles.quoteHighlight}>
                      {active.quoteHighlight}
                    </span>
                    {active.quoteSuffix}
                  </blockquote>
                  <div className={styles.authorBlock}>
                    <span className={styles.authorRole}>
                      {active.authorRole}
                    </span>
                    <span className={styles.authorCompany}>
                      {active.authorCompany}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`${styles.tabsRow} ${
                visible ? `${styles.visible} ${styles.delay2}` : styles.hidden
              }`}
              role="tablist"
              aria-label="Client impact outcomes"
            >
              {IMPACT_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectSlide(idx)}
                    className={`${styles.tabBtn} ${
                      isActive ? styles.tabBtnActive : ""
                    }`}
                  >
                    <span className={styles.tabTopLine} aria-hidden="true" />
                    <span className={styles.tabMeta}>
                      <span className={styles.tabNum}>{item.num}</span>
                      <span className={styles.tabSector}>{item.sector}</span>
                    </span>
                    <span className={styles.tabLabelRow}>
                      <span className={styles.tabLabel}>{item.label}</span>
                      {isActive && (
                        <ChevronRight size={15} className={styles.tabChevron} />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
