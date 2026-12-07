"use client";

import { useEffect, useRef } from "react";
import { GPTW_BADGES, GPTW_GALLERY_PHOTOS } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./GptwArcGallery.module.scss";

const BADGE_DELAYS = [styles.bd0, styles.bd1, styles.bd2];

export function GptwArcGallery() {
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>(0.1);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const arcRef = useRef<HTMLDivElement>(null);
  const arcLineRef = useRef<SVGPathElement>(null);
  const progRef = useRef<HTMLElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const arc = arcRef.current;
    const arcLine = arcLineRef.current;
    const prog = progRef.current;
    if (!track || !stage || !arc) return;

    const N = GPTW_GALLERY_PHOTOS.length;
    const STEP = 30;
    const TOTAL = N * STEP;

    let W = 0;
    let H = 0;
    let tw = 160;
    let th = 120;
    let Rx = 500;
    let Ry = 76;
    let cx = 500;
    let cy = 140;
    let isVisible = true;

    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    const layout = () => {
      W = arc.clientWidth;
      H = arc.clientHeight;
      tw = Math.max(96, Math.min(168, W * 0.125));
      th = tw * 0.7;
      Rx = Math.min(W * 0.43, 590);
      cx = W / 2;
      cy = H - th / 2 - 36;
      Ry = Math.min(76, Math.max(40, cy - th / 2 - 12));
      tileRefs.current.forEach((t) => {
        if (!t) return;
        t.style.width = `${tw}px`;
        t.style.height = `${th}px`;
        t.style.marginLeft = `${-tw / 2}px`;
        t.style.marginTop = `${-th / 2}px`;
      });

      if (arcLine) {
        const x1 = cx - Rx;
        const x2 = cx + Rx;
        arcLine.setAttribute(
          "d",
          `M ${x1.toFixed(1)} ${cy.toFixed(1)} A ${Rx.toFixed(1)} ${Ry.toFixed(
            1
          )} 0 0 1 ${x2.toFixed(1)} ${cy.toFixed(1)}`
        );
      }
    };

    const render = (rot: number) => {
      for (let i = 0; i < N; i++) {
        const a = (i * STEP + 15 + rot) % TOTAL;
        const normA = a < 0 ? a + TOTAL : a;
        const r = (normA * Math.PI) / 180;
        const s = Math.sin(r);
        const c = Math.cos(r);
        const o = clamp(normA / 14, 0, 1) * clamp((180 - normA) / 14, 0, 1);
        const x = cx + Rx * c;
        const y = cy - Ry * s;
        const tilt =
          ((Math.atan2(Ry * c, Rx * Math.max(s, 0.15)) * 180) / Math.PI) * 0.42;
        const sc = 0.86 + 0.16 * Math.max(s, 0);
        const t = tileRefs.current[i];
        if (!t) continue;
        t.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(
          1
        )}px) rotate(${tilt.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        t.style.opacity = o.toFixed(2);
        t.style.zIndex = String(Math.round(s * 100) + 100);
        t.style.pointerEvents = o < 0.3 ? "none" : "auto";
      }
    };

    let drag = 0;
    let cur = 0;
    let target = 0;

    const progress = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 1);
      if (prog) prog.style.width = `${p * 100}%`;
      target = p * TOTAL + drag;
    };

    let down = false;
    let lx = 0;

    const onDown = (e: PointerEvent) => {
      down = true;
      lx = e.clientX;
      arc.classList.add(styles.arcGrabbing);
      try {
        arc.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      drag += -(e.clientX - lx) * 0.25;
      lx = e.clientX;
    };
    const onUp = () => {
      down = false;
      arc.classList.remove(styles.arcGrabbing);
    };

    arc.addEventListener("pointerdown", onDown);
    arc.addEventListener("pointermove", onMove);
    arc.addEventListener("pointerup", onUp);
    arc.addEventListener("pointercancel", onUp);

    const onResize = () => {
      layout();
      render(cur);
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    layout();
    progress();
    cur = target;
    render(cur);

    let rafId = 0;
    const loop = () => {
      if (isVisible) {
        progress();
        const d = target - cur;
        if (Math.abs(d) > 0.01) {
          cur += d * 0.14;
          render(cur);
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      arc.removeEventListener("pointerdown", onDown);
      arc.removeEventListener("pointermove", onMove);
      arc.removeEventListener("pointerup", onUp);
      arc.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div id="culture" ref={trackRef} className={styles.track}>
      <section ref={stageRef} className={styles.stage}>
        <div
          ref={revealRef}
          className={`${styles.header} ${
            visible ? styles.headerVisible : styles.headerHidden
          }`}
        >
          <div className={styles.pill}>
            <span className={styles.pillDot} />
            Great Place to Work®
          </div>

          <h2 className={styles.heading}>
            Recognized as a Great Place to Work®
            <br />
            <span className={styles.headingGradient}>
              for 3 Consecutive Years.
            </span>
          </h2>
        </div>

        <div className={styles.midRow}>
          <div
            className={`${styles.statLeft} ${
              visible ? styles.statVisible : styles.statLeftHidden
            }`}
          >
            <b>3×</b>
            <small>Years certified in a row</small>
            <i />
          </div>

          <div className={styles.badgesRow}>
            {GPTW_BADGES.map((badge, idx) => (
              <div
                key={badge.date}
                className={`${styles.badgeCard} ${
                  badge.latest ? styles.badgeCardMain : ""
                } ${visible ? `${styles.badgeVisible} ${BADGE_DELAYS[idx]}` : styles.badgeHidden}`}
              >
                {badge.latest && (
                  <span className={styles.latestTag}>Latest</span>
                )}
                <img
                  src={badge.src}
                  alt={`Great Place to Work Certified ${badge.date}`}
                  className={
                    badge.latest ? styles.badgeImgMain : styles.badgeImg
                  }
                />
              </div>
            ))}
          </div>

          <div
            className={`${styles.statRight} ${
              visible ? styles.statVisible : styles.statRightHidden
            }`}
          >
            <b>TRUST</b>
            <small>Built on People &amp; Purpose</small>
            <i />
          </div>
        </div>

        <div ref={arcRef} className={styles.arc}>
          <svg aria-hidden="true" className={styles.arcLineSvg}>
            <path
              ref={arcLineRef}
              fill="none"
              stroke="rgba(159, 182, 255, 0.25)"
              strokeWidth="1.5"
              strokeDasharray="6 8"
            />
          </svg>

          {GPTW_GALLERY_PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              className={styles.tile}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                className={styles.tileImg}
              />
            </div>
          ))}
        </div>

        <div className={styles.hint}>
          <span>Scroll or drag to rotate</span>
          <div className={styles.progTrack}>
            <i ref={progRef} className={styles.progFill} />
          </div>
        </div>
      </section>
    </div>
  );
}
