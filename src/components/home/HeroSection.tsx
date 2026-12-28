"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, PieChart } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ROUTES } from "@/lib/routes";
import styles from "./HeroSection.module.scss";

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    setHeroReady(true);
    const hero = heroRef.current;
    if (!hero) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) return;

    let nx = 0;
    let ny = 0;
    let tx = 0;
    let ty = 0;
    let rafId = 0;
    const depths = [14, 18];

    const onPointerMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      nx = 0;
      ny = 0;
    };

    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerleave", onPointerLeave);

    const tick = () => {
      tx += (nx - tx) * 0.08;
      ty += (ny - ty) * 0.08;
      floatRefs.current.forEach((el, idx) => {
        if (!el) return;
        const d = depths[idx] ?? 12;
        el.style.transform = `translate3d(${(tx * d).toFixed(2)}px, ${(
          ty * d
        ).toFixed(2)}px, 0)`;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div id="top" className={styles.outer}>
      <section ref={heroRef} className={styles.hero}>
        <div className={styles.bgWrap} aria-hidden="true">
          <img
            src="/media/home-hero-bg.png"
            alt=""
            className={styles.bgImg}
          />
        </div>

        <Navbar onOpenContact={onOpenContact} />

        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <h1
              className={`${styles.revealItem} ${styles.headline} ${
                heroReady ? styles.visibleUp : styles.hiddenUp
              }`}
            >
              You Envision,
              <br />
              We Engineer
              <br />
              <span className={styles.headlineAccent}>to Elevate.</span>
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

          <div
            className={`${styles.visualCol} ${styles.revealItem} ${
              heroReady
                ? `${styles.visibleUp} ${styles.delay110}`
                : styles.hiddenUp
            }`}
          >
            <div className={styles.visualStage}>
              <div className={styles.mainImageFrame}>
                <img
                  src="/media/home-hero-main.png"
                  alt="AI and human hand touching a glowing digital analytics interface"
                  className={styles.mainImage}
                />

                <img
                  src="/media/home-hero-badges.png"
                  alt="Future Ready, Built to Scale"
                  className={styles.badgesImg}
                />

                <div
                  ref={(el) => {
                    floatRefs.current[0] = el;
                  }}
                  className={`${styles.floatWrap} ${styles.floatDecisions}`}
                >
                  <div className={`${styles.floatCard} ${styles.floatAnimA}`}>
                    <div className={styles.decisionHeader}>
                      <span className={styles.floatIconBox} aria-hidden="true">
                        <PieChart size={15} strokeWidth={2.1} />
                      </span>
                      <span className={styles.intelligencePill}>
                        <span className={styles.intelligenceDot} />
                        Intelligence
                      </span>
                    </div>
                    <div className={styles.decisionTitle}>Data to Decisions</div>
                    <div className={styles.decisionSub}>
                      Turning complex data into meaningful insights.
                    </div>
                  </div>
                </div>

                <div
                  ref={(el) => {
                    floatRefs.current[1] = el;
                  }}
                  className={`${styles.floatWrap} ${styles.floatAvailability}`}
                >
                  <div className={`${styles.floatCard} ${styles.floatAnimB}`}>
                    <div className={styles.availabilityHeader}>
                      <span className={styles.floatIconBox} aria-hidden="true">
                        <Database size={15} strokeWidth={2.1} />
                      </span>
                      <span className={styles.availabilityEyebrow}>
                        DATA AVAILABILITY
                      </span>
                    </div>
                    <div className={styles.availabilityMetric}>
                      <span>Days</span>
                      <span className={styles.availabilityArrow} aria-hidden="true">
                        →
                      </span>
                      <span className={styles.availabilityHours}>Hours</span>
                    </div>
                    <div className={styles.availabilityTrack} aria-hidden="true">
                      <span className={styles.availabilityFill} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
