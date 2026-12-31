"use client";

import { useEffect, useState, type SyntheticEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, PieChart } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ROUTES } from "@/lib/routes";
import styles from "./HeroSection.module.scss";

interface HeroSectionProps {
  onOpenContact: () => void;
}

const HEADLINE_LINES = [
  "You Envision,",
  "We Engineer",
  "to Elevate.",
] as const;

function getActiveLineForTime(seconds: number): number {
  if (seconds < 6) return 0; // 00:00 - 00:06: "You Envision,"
  if (seconds < 16) return 1; // 00:06 - 00:16: "We Engineer"
  return 2; // 00:16 - 00:19: "to Elevate."
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const [heroReady, setHeroReady] = useState<boolean>(false);
  const [activeLine, setActiveLine] = useState<number>(0);

  useEffect(() => {
    setHeroReady(true);
  }, []);

  const handleTimeUpdate = (e: SyntheticEvent<HTMLVideoElement>) => {
    const nextLine = getActiveLineForTime(e.currentTarget.currentTime);
    setActiveLine((prev) => (prev !== nextLine ? nextLine : prev));
  };

  return (
    <div id="top" className={styles.outer}>
      <section className={styles.hero}>
        <div className={styles.bgWrap} aria-hidden="true">
          <video
            src="/media/home-hero-video.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            className={styles.bgVideo}
          />
          <div className={styles.shadowLeft} />
          <div className={styles.shadowTop} />
        </div>

        <Navbar onOpenContact={onOpenContact} />

        <div className={styles.contentWrap}>
          <div className={styles.copyCol}>
            <h1
              className={`${styles.revealItem} ${styles.headline} ${
                heroReady ? styles.visibleUp : styles.hiddenUp
              }`}
            >
              {HEADLINE_LINES.map((line, index) => (
                <span
                  key={line}
                  className={`${styles.headlineLine} ${
                    activeLine === index ? styles.headlineLineActive : ""
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className={`${styles.revealItem} ${styles.lead} ${
                heroReady
                  ? `${styles.visibleUp} ${styles.delay110}`
                  : styles.hiddenUp
              }`}
            >
              Intelligence is the New Operating Advantage.
              <br />
              We help you build it deliberately across Data, AI,
              <br />
              Analytics, Cloud, ERP and Digital Modernization.
            </p>

            <div
              className={`${styles.revealItem} ${styles.ctaRow} ${
                heroReady
                  ? `${styles.visibleUp} ${styles.delay210}`
                  : styles.hiddenUp
              }`}
            >
              <button
                type="button"
                onClick={onOpenContact}
                className={styles.primaryBtn}
              >
                Let’s Talk
                <span className={styles.primaryBtnIcon}>
                  <ArrowUpRight size={16} />
                </span>
              </button>

              <Link href={ROUTES.COMPANY} className={styles.secondaryBtn}>
                More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
