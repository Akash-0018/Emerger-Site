"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cloud, Cpu, Database, GitFork } from "lucide-react";
import styles from "./InteractiveOrbitStage.module.scss";

interface InteractiveOrbitStageProps {
  visible: boolean;
  onCenterClick: () => void;
  variant?: "arrow" | "contact";
}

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

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);

    const frame = () => {
      tx += (nx - tx) * 0.08;
      ty += (ny - ty) * 0.08;
      rings.style.transform = `translate3d(${(-tx * 8).toFixed(1)}px, ${(-ty * 8).toFixed(1)}px, 0)`;
      pills.style.transform = `translate3d(${(tx * 12).toFixed(1)}px, ${(ty * 10).toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const isHovering = hoveredIdx !== null;

  return (
    <div ref={stageRef} className={styles.stage}>
      <div ref={ringsRef} className={styles.ringsLayer}>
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
        ) : (
          <img
            src="/media/cta-contact-icon.png"
            alt="Contact our team"
            className={styles.centerIconImg}
          />
        )}
      </button>

      <div ref={pillsRef} className={styles.pillsLayer}>
        {ORBITAL_PILLS.map((pill, idx) => {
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
