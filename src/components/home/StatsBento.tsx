"use client";

import { useEffect, useRef, useState } from "react";
import { Layers, Star, Users } from "lucide-react";
import styles from "./StatsBento.module.scss";

const FLAG_AVATARS = [
  { src: "/media/stat-flag-us.svg", alt: "United States" },
  { src: "/media/stat-flag-in.svg", alt: "India" },
  { src: "/media/stat-flag-ae.svg", alt: "United Arab Emirates" },
  { src: "/media/stat-flag-ca.svg", alt: "Canada" },
];

export function StatsBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [clients, setClients] = useState(0);
  const [solutions, setSolutions] = useState(0);

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.width = hasEntered ? "88%" : "0%";
    }
  }, [hasEntered]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setHasEntered(true);

          if (rm) {
            setClients(70);
            setSolutions(100);
            return;
          }

          cancelAnimationFrame(rafId);
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / 1400);
            const e = 1 - Math.pow(1 - p, 3);
            setClients(Math.round(70 * e));
            setSolutions(Math.round(100 * e));
            if (p < 1) rafId = requestAnimationFrame(tick);
          };
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
          setHasEntered(false);
          setClients(0);
          setSolutions(0);
        }
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  return (
    <section id="stats" ref={sectionRef} className={styles.section}>
      <div className={styles.grid}>
        <article
          className={`${styles.heroCard} ${
            hasEntered ? styles.visible : styles.hidden
          }`}
        >
          <div className={styles.glowOrb} />
          <div className={styles.ringOrb} />

          <div className={styles.topRow}>
            <span className={styles.decadePill}>
              <b className={styles.decadeDot} />
              A DECADE STRONG
            </span>
            <div className={styles.heroIconBox}>
              <Star size={20} />
            </div>
          </div>

          <div className={styles.bottomBlock}>
            <div className={styles.heroNum}>
              10<sup>TH</sup>
            </div>
            <div className={styles.heroLabel}>Year of service</div>
            <div className={styles.heroSub}>
              A decade of engineering technology that lasts.
            </div>
          </div>
        </article>

        <article
          className={`${styles.lightCard} ${
            hasEntered ? `${styles.visible} ${styles.delay1}` : styles.hidden
          }`}
        >
          <div className={styles.topRow}>
            <div className={styles.lightIconBox}>
              <Users size={20} />
            </div>
            <span className={styles.trendPill}>▲ Growing</span>
          </div>

          <div className={styles.bottomBlock}>
            <div className={styles.lightNum}>
              {clients}
              <sup>+</sup>
            </div>
            <div className={styles.lightLabel}>Clients worldwide</div>
            <div className={styles.avatars}>
              {FLAG_AVATARS.map((flag) => (
                <span key={flag.alt} className={styles.avatar}>
                  <img
                    src={flag.src}
                    alt={flag.alt}
                    className={styles.avatarImg}
                  />
                </span>
              ))}
            </div>
          </div>
        </article>

        <article
          className={`${styles.lightCard} ${
            hasEntered ? `${styles.visible} ${styles.delay2}` : styles.hidden
          }`}
        >
          <div className={styles.topRow}>
            <div className={styles.lightIconBox}>
              <Layers size={20} />
            </div>
            <span className={styles.trendPill}>▲ Delivered</span>
          </div>

          <div className={styles.bottomBlock}>
            <div className={styles.lightNum}>
              {solutions}
              <sup>+</sup>
            </div>
            <div className={styles.lightLabel}>Solutions delivered</div>
            <div className={styles.barTrack}>
              <i ref={barRef} className={styles.barFill} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
