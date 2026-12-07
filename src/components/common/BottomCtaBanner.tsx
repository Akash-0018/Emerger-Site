"use client";

import Link from "next/link";
import { ArrowUpRight, Cloud, Cpu, Database, GitFork } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { ROUTES } from "@/lib/routes";
import styles from "./BottomCtaBanner.module.scss";

const ORBITAL_PILLS = [
  {
    title: "Data",
    subtitle: "Engineering",
    icon: Database,
    posCls: styles.pillPos0,
  },
  {
    title: "Cloud",
    subtitle: "Managed Services",
    icon: Cloud,
    posCls: styles.pillPos1,
  },
  {
    title: "AI",
    subtitle: "Analytics",
    icon: Cpu,
    posCls: styles.pillPos2,
  },
  {
    title: "ERP",
    subtitle: "Planning",
    icon: GitFork,
    posCls: styles.pillPos3,
  },
];

interface BottomCtaBannerProps {
  onOpenContact: () => void;
  eyebrow?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  lead?: string | null;
  ctaLabel?: string;
  showSecondaryCta?: boolean;
}

export function BottomCtaBanner({
  onOpenContact,
  eyebrow = "let’s build what’s next",
  headingPrefix,
  headingHighlight,
  lead = "Across Data, AI, Analytics, Cloud, ERP and Digital Modernization.",
  ctaLabel = "Let’s Talk",
  showSecondaryCta = true,
}: BottomCtaBannerProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.18);

  return (
    <section ref={ref} className={styles.section}>
      <div
        className={`${styles.banner} ${
          visible ? styles.bannerVisible : styles.bannerHidden
        }`}
      >
        <div className={styles.grid}>
          <div className={styles.leftCol}>
            <span className={styles.eyebrow}>
              <i />
              {eyebrow}
            </span>

            <h2 className={styles.heading}>
              {headingPrefix ? (
                <>
                  {headingPrefix} <span>{headingHighlight}</span>
                </>
              ) : (
                <>
                  Your Next Chapter of
                  <br />
                  Innovation <span>Starts Here.</span>
                </>
              )}
            </h2>

            {lead && <p className={styles.lead}>{lead}</p>}

            <div className={styles.ctaRow}>
              <button
                type="button"
                onClick={onOpenContact}
                className={styles.primaryBtn}
              >
                {ctaLabel}
                <span className={styles.primaryIcon}>
                  <ArrowUpRight size={16} />
                </span>
              </button>

              {showSecondaryCta && (
                <Link href={ROUTES.COMPANY} className={styles.secondaryBtn}>
                  More About Us
                </Link>
              )}
            </div>
          </div>

          <div className={styles.orbitStage}>
            <div className={styles.ring1} />
            <div className={styles.ring2} />
            <div className={styles.ring3} />

            <div className={styles.orbitDots}>
              <span className={styles.dotTop} />
              <span className={styles.dotRight} />
              <span className={styles.dotLeft} />
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              aria-label="Start a conversation"
              className={styles.centerNode}
            >
              <ArrowUpRight size={24} />
            </button>

            {ORBITAL_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <button
                  type="button"
                  onClick={onOpenContact}
                  key={pill.title}
                  className={`${styles.domainPill} ${pill.posCls} ${
                    visible ? styles.pillVisible : styles.pillHidden
                  }`}
                >
                  <div className={styles.pillIcon}>
                    <Icon size={16} />
                  </div>
                  <div className={styles.pillText}>
                    <div className={styles.pillTitle}>{pill.title}</div>
                    <div className={styles.pillSub}>{pill.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
