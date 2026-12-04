"use client";

import { useEffect, useRef } from "react";
import { Building2, Box, HeartPulse } from "lucide-react";
import { TESTIMONIALS, type TestimonialItem } from "@/data/siteData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./testimonialsSection.module.scss";

const TILT_CLASSES: Record<TestimonialItem["tilt"], string> = {
  left: styles.tiltLeft,
  center: styles.tiltCenter,
  right: styles.tiltRight,
};

function CompanyIcon({ icon }: { icon: TestimonialItem["icon"] }) {
  switch (icon) {
    case "supply":
      return <Box size={20} />;
    case "enterprise":
      return <Building2 size={20} />;
    case "healthcare":
      return <HeartPulse size={20} />;
  }
}

export function TestimonialsSection() {
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>(0.12);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const rail = railRef.current;
    const prog = progRef.current;
    if (!track || !stage || !rail) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    let drag = 0;
    let cur = 0;
    let target = 0;
    let maxShift = 0;
    let isVisible = true;

    const measure = () => {
      const viewW = stage.clientWidth;
      const railW = rail.scrollWidth;
      maxShift = Math.max(0, railW - viewW + 80);
    };

    const updateTarget = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 1);
      if (prog) prog.style.width = `${p * 100}%`;
      const startOffset = Math.min(180, stage.clientWidth * 0.14);
      target = rm ? 0 : startOffset - p * (maxShift + startOffset) + drag;
    };

    let down = false;
    let lx = 0;

    const onDown = (e: PointerEvent) => {
      down = true;
      lx = e.clientX;
      rail.classList.add(styles.railGrabbing);
      try {
        rail.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      drag += e.clientX - lx;
      lx = e.clientX;
    };
    const onUp = () => {
      down = false;
      rail.classList.remove(styles.railGrabbing);
    };

    rail.addEventListener("pointerdown", onDown);
    rail.addEventListener("pointermove", onMove);
    rail.addEventListener("pointerup", onUp);
    rail.addEventListener("pointercancel", onUp);

    const onResize = () => {
      measure();
      updateTarget();
      cur = target;
      rail.style.transform = `translate3d(${cur.toFixed(1)}px, 0, 0)`;
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    measure();
    updateTarget();
    cur = target;
    rail.style.transform = `translate3d(${cur.toFixed(1)}px, 0, 0)`;

    let rafId = 0;
    const loop = () => {
      if (isVisible) {
        updateTarget();
        const d = target - cur;
        if (Math.abs(d) > 0.05) {
          cur += d * 0.12;
          rail.style.transform = `translate3d(${cur.toFixed(1)}px, 0, 0)`;
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      rail.removeEventListener("pointerdown", onDown);
      rail.removeEventListener("pointermove", onMove);
      rail.removeEventListener("pointerup", onUp);
      rail.removeEventListener("pointercancel", onUp);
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

          <div ref={railRef} className={styles.rail}>
            {carouselItems.map((item, idx) => (
              <article
                key={idx}
                className={`${styles.card} ${TILT_CLASSES[item.tilt]}`}
              >
                <div>
                  <div className={styles.quoteMark}>“</div>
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
              </article>
            ))}
          </div>
        </div>

        <div className={styles.hint}>
          <span>Scroll or drag to explore</span>
          <div className={styles.progTrack}>
            <i ref={progRef} className={styles.progFill} />
          </div>
        </div>
      </section>
    </div>
  );
}
