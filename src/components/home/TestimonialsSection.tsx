"use client";

import { useEffect, useRef } from "react";
import { TESTIMONIALS, type TestimonialItem } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./TestimonialsSection.module.scss";

function CompanyIcon({ icon }: { icon: TestimonialItem["icon"] }) {
  switch (icon) {
    case "supply":
      return (
        <img
          src="/media/testimonial-supply.svg"
          alt=""
          aria-hidden="true"
          className={styles.companyIconImg}
        />
      );
    case "enterprise":
      return (
        <img
          src="/media/testimonial-enterprise.svg"
          alt=""
          aria-hidden="true"
          className={styles.companyIconImg}
        />
      );
    case "healthcare":
      return (
        <img
          src="/media/testimonial-healthcare.svg"
          alt=""
          aria-hidden="true"
          className={styles.companyIconImg}
        />
      );
  }
}

export function TestimonialsSection() {
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>(0.1, false);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const arcRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const arc = arcRef.current;
    if (!track || !stage || !arc) return;

    const N = TESTIMONIALS.length * 2;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    let W = 0;
    let H = 0;
    let cardW = 340;
    let gap = 32;
    let stepX = 372;
    let Ry = 48;
    let cx = 500;
    let cy = 220;
    let startCenter = 1;
    let maxSteps = N - 3;
    let drag = 0;
    let cur = 0;
    let target = 0;
    let isVisible = true;

    const layout = () => {
      W = arc.clientWidth;
      H = arc.clientHeight;
      if (W < 640) {
        cardW = Math.max(250, Math.min(296, W - 44));
        gap = 32;
        Ry = 22;
        startCenter = 0;
        maxSteps = N - 1;
      } else if (W < 1024) {
        cardW = 292;
        gap = 42;
        Ry = 32;
        startCenter = 0;
        maxSteps = N - 1;
      } else if (W < 1280) {
        cardW = 286;
        gap = 46;
        Ry = 40;
        startCenter = 1;
        maxSteps = N - 3;
      } else {
        cardW = 330;
        gap = 54;
        Ry = 46;
        startCenter = 1;
        maxSteps = N - 3;
      }

      stepX = cardW + gap;
      cx = W / 2;
      cy = H / 2 + Ry * 0.45;

      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.width = `${cardW}px`;
        const h = card.offsetHeight || 340;
        card.style.marginLeft = `${-cardW / 2}px`;
        card.style.marginTop = `${-h / 2}px`;
      });
    };

    const render = (stepOffset: number) => {
      for (let i = 0; i < N; i++) {
        const slot = i - (startCenter + stepOffset);
        const card = cardRefs.current[i];
        if (!card) continue;

        if (Math.abs(slot) > 1.6) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          card.style.zIndex = "1";
          continue;
        }

        const archCurve = Math.max(0, 1 - Math.pow(slot / 1.75, 2));
        const x = cx + slot * stepX;
        const y = cy - Ry * archCurve;
        const tilt = slot * 4.5;
        const sc = 0.94 + 0.06 * archCurve;
        const o = clamp(1 - (Math.abs(slot) - 1.05) / 0.5, 0, 1);

        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        card.style.opacity = o.toFixed(2);
        card.style.zIndex = String(Math.round(archCurve * 100) + 10);
        card.style.pointerEvents = o < 0.35 ? "none" : "auto";
      }
    };

    const updateTarget = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 1);
      target = rm ? 0 : clamp(p * maxSteps + drag, 0, maxSteps);
    };

    let down = false;
    let lx = 0;

    const onDown = (e: PointerEvent) => {
      down = true;
      lx = e.clientX;
      arc.classList.add(styles.railGrabbing);
      try {
        arc.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      drag = clamp(drag - (e.clientX - lx) / stepX, -maxSteps, maxSteps);
      lx = e.clientX;
    };
    const onUp = () => {
      down = false;
      arc.classList.remove(styles.railGrabbing);
    };

    arc.addEventListener("pointerdown", onDown);
    arc.addEventListener("pointermove", onMove);
    arc.addEventListener("pointerup", onUp);
    arc.addEventListener("pointercancel", onUp);

    const onResize = () => {
      layout();
      updateTarget();
      cur = target;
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
    updateTarget();
    cur = target;
    render(cur);

    let rafId = 0;
    const loop = () => {
      if (isVisible) {
        updateTarget();
        const d = target - cur;
        if (Math.abs(d) > 0.02) {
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

  const carouselItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div id="testimonials" ref={trackRef} className={styles.track}>
      <section ref={stageRef} className={styles.stage}>
        <div
          ref={revealRef}
          className={`${styles.header} ${
            visible ? styles.headerVisible : styles.headerHidden
          }`}
        >
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowBar} />
            Testimonial
          </div>
          <h2 className={styles.heading}>
            <span className={styles.headingBlue}>Real Stories.</span> Lasting
            Partnerships.
          </h2>
        </div>

        <div className={styles.carouselWrap}>
          <div aria-hidden="true" className={styles.watermark}>
            TESTIMONIAL
          </div>

          <div ref={arcRef} className={styles.rail}>
            {carouselItems.map((item, idx) => (
              <article
                key={idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={styles.card}
              >
                <div className={styles.cardInner}>
                  <div>
                    <div className={styles.quoteMark} aria-hidden="true">
                      <svg
                        viewBox="0 0 40 40"
                        width="36"
                        height="36"
                        fill="currentColor"
                      >
                        <path d="M8 21h8v12H4V21c0-6.5 3.6-11.4 10-13l1.6 4.4C11.4 13.7 9.2 16.5 8.8 21H8zm18 0h8v12H22V21c0-6.5 3.6-11.4 10-13l1.6 4.4C29.4 13.7 27.2 16.5 26.8 21H26z" />
                      </svg>
                    </div>
                    <p className={styles.quoteText}>{item.quote}</p>
                  </div>

                  <div className={styles.authorBlock}>
                    <div className={styles.authorRole}>{item.role}</div>
                    {item.department && (
                      <div className={styles.authorDept}>{item.department}</div>
                    )}

                    <div className={styles.companyBanner}>
                      <div className={styles.companyIcon}>
                        <CompanyIcon icon={item.icon} />
                      </div>
                      <div className={styles.companyName}>{item.company}</div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
