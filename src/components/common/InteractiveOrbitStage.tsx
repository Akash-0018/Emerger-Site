"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cloud, Cpu, Database, GitFork } from "lucide-react";
import styles from "./InteractiveOrbitStage.module.scss";

interface InteractiveOrbitStageProps {
  visible: boolean;
  onCenterClick: () => void;
  variant?: "arrow" | "contact" | "industries";
}

interface IndustryOrbitalPill {
  title: string;
  subtitle: string;
  href: string;
  iconSrc: string;
  posCls: string;
}

const INDUSTRY_ORBITAL_PILLS: IndustryOrbitalPill[] = [
  {
    title: "Retail",
    subtitle: "Commerce",
    href: "/industries/retail",
    iconSrc: "/media/industry-icon-retail.svg",
    posCls: styles.indPillTop,
  },
  {
    title: "Manufacturing",
    subtitle: "Production",
    href: "/industries/manufacturing",
    iconSrc: "/media/industry-icon-manufacturing.svg",
    posCls: styles.indPillRight,
  },
  {
    title: "Financial Services",
    subtitle: "Banking & Insurance",
    href: "/industries/banking-financial-services",
    iconSrc: "/media/industry-icon-financial.svg",
    posCls: styles.indPillBotRight,
  },
  {
    title: "Healthcare",
    subtitle: "Life Sciences",
    href: "/industries/healthcare",
    iconSrc: "/media/industry-icon-healthcare.svg",
    posCls: styles.indPillBotLeft,
  },
  {
    title: "Technology",
    subtitle: "Software & IT",
    href: "/industries/telecom-media",
    iconSrc: "/media/industry-icon-technology.svg",
    posCls: styles.indPillLeft,
  },
];

const SPOKE_CLASSES = [
  styles.indSpoke0,
  styles.indSpoke1,
  styles.indSpoke2,
  styles.indSpoke3,
  styles.indSpoke4,
];

const ORBITAL_PILLS = [
  {
    title: "Data",
    subtitle: "Engineering",
    href: "/services/data-foundations",
    icon: Database,
    posCls: styles.pillPos0,
  },
  {
    title: "Cloud",
    subtitle: "Managed Services",
    href: "/services/cloud-platform-services",
    icon: Cloud,
    posCls: styles.pillPos1,
  },
  {
    title: "AI",
    subtitle: "Analytics",
    href: "/services/gen-ai",
    icon: Cpu,
    posCls: styles.pillPos2,
  },
  {
    title: "ERP",
    subtitle: "Planning",
    href: "/services/erp-services",
    icon: GitFork,
    posCls: styles.pillPos3,
  },
];

export function InteractiveOrbitStage({
  visible,
  onCenterClick,
  variant = "contact",
}: InteractiveOrbitStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringsRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const rings = ringsRef.current;
    const pills = pillsRef.current;
    if (!stage || !rings || !pills) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let nx = 0;
    let ny = 0;
    let tx = 0;
    let ty = 0;
    let scrollTargetDeg = window.scrollY * 0.08;
    let scrollDeg = scrollTargetDeg;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };

    const onLeave = () => {
      nx = 0;
      ny = 0;
    };

    const onScroll = () => {
      scrollTargetDeg = window.scrollY * 0.08;
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    const frame = () => {
      tx += (nx - tx) * 0.08;
      ty += (ny - ty) * 0.08;
      scrollDeg += (scrollTargetDeg - scrollDeg) * 0.08;
      rings.style.transform = `translate3d(${(-tx * 8).toFixed(1)}px, ${(-ty * 8).toFixed(1)}px, 0) rotate(${scrollDeg.toFixed(2)}deg)`;
      pills.style.transform = `translate3d(${(tx * 12).toFixed(1)}px, ${(ty * 10).toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isHovering = hoveredIdx !== null;
  const isIndustries = variant === "industries";

  return (
    <div
      ref={stageRef}
      className={`${styles.stage} ${isIndustries ? styles.stageIndustries : ""}`}
    >
      <div ref={ringsRef} className={styles.ringsLayer}>
        {isIndustries &&
          SPOKE_CLASSES.map((spokeCls) => (
            <span key={spokeCls} className={`${styles.indSpoke} ${spokeCls}`} />
          ))}
        <div
          className={`${styles.ring1} ${isHovering ? styles.ringBoost : ""}`}
        />
        <div
          className={`${styles.ring2} ${isHovering ? styles.ringBoost : ""}`}
        />
        <div
          className={`${styles.ring3} ${isHovering ? styles.ringBoost : ""}`}
        />
        <div className={styles.ring4} />

        <div
          className={`${styles.orbitTrack1} ${
            isHovering ? styles.orbitFast : ""
          }`}
        >
          <span className={styles.planetWhite} />
        </div>
        <div
          className={`${styles.orbitTrack2} ${
            isHovering ? styles.orbitFast : ""
          }`}
        >
          <span className={styles.planetGreen} />
          <span className={styles.planetGreenOpposite} />
        </div>
        <div
          className={`${styles.orbitTrack3} ${
            isHovering ? styles.orbitFast : ""
          }`}
        >
          <span className={styles.planetSky} />
        </div>
        <div className={styles.orbitTrack4}>
          <span className={styles.planetOuter} />
        </div>
      </div>

      <button
        type="button"
        onClick={onCenterClick}
        aria-label="Start a conversation"
        className={`${styles.centerNode} ${
          isHovering ? styles.centerNodePulse : ""
        }`}
      >
        {variant === "arrow" ? (
          <ArrowUpRight size={24} />
        ) : isIndustries ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={styles.centerGridSvg}
            aria-hidden="true"
          >
            <rect
              x="3.5"
              y="3.5"
              width="7"
              height="7"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="13.5"
              y="3.5"
              width="7"
              height="7"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="3.5"
              y="13.5"
              width="7"
              height="7"
              rx="2"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="13.5"
              y="13.5"
              width="7"
              height="7"
              rx="2"
              fill="currentColor"
            />
          </svg>
        ) : (
          <img
            src="/media/cta-contact-icon.png"
            alt="Contact our team"
            className={styles.centerIconImg}
          />
        )}
      </button>

      <div ref={pillsRef} className={styles.pillsLayer}>
        {isIndustries
          ? INDUSTRY_ORBITAL_PILLS.map((pill, idx) => (
              <Link
                key={pill.title}
                href={pill.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`${styles.domainPill} ${styles.indPill} ${pill.posCls} ${
                  visible ? styles.pillVisible : styles.pillHidden
                }`}
              >
                <div className={`${styles.pillIcon} ${styles.indPillIcon}`}>
                  <img
                    src={pill.iconSrc}
                    alt=""
                    aria-hidden="true"
                    className={styles.indIconImg}
                  />
                </div>
                <div>
                  <div className={styles.pillTitle}>{pill.title}</div>
                  <div className={styles.pillSub}>{pill.subtitle}</div>
                </div>
              </Link>
            ))
          : ORBITAL_PILLS.map((pill, idx) => {
              const Icon = pill.icon;
              return (
                <Link
                  key={pill.title}
                  href={pill.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`${styles.domainPill} ${pill.posCls} ${
                    visible ? styles.pillVisible : styles.pillHidden
                  }`}
                >
                  <div className={styles.pillIcon}>
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className={styles.pillTitle}>{pill.title}</div>
                    <div className={styles.pillSub}>{pill.subtitle}</div>
                  </div>
                </Link>
              );
            })}
      </div>
    </div>
  );
}
