"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactModal } from "@/components/ui/ContactModal";
import { InteractiveOrbitStage } from "@/components/common/InteractiveOrbitStage";
import { type ServiceDetailData } from "@/data/servicesData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./serviceDetail.module.scss";

const CARD_DELAYS = [styles.cd0, styles.cd1, styles.cd2];
const ERP_DELAYS = [styles.ed0, styles.ed1, styles.ed2, styles.ed3];

function CapabilitiesCarousel({
  service,
  onOpenContact,
}: {
  service: ServiceDetailData;
  onOpenContact: () => void;
}) {
  const { ref: headRef, visible: headVisible } = useReveal<HTMLDivElement>(0.15);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    const prog = progRef.current;
    if (!track || !stage || !viewport || !rail) return;

    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    let drag = 0;
    let cur = 0;
    let target = 0;
    let maxShift = 0;
    let isVisible = true;

    const measure = () => {
      maxShift = Math.max(0, rail.scrollWidth - viewport.clientWidth);
    };

    const updateTarget = () => {
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 1);
      if (prog) prog.style.width = `${p * 100}%`;
      target = rm ? 0 : -p * maxShift + drag;
    };

    let down = false;
    let lx = 0;

    const onDown = (e: PointerEvent) => {
      down = true;
      lx = e.clientX;
      rail.classList.add(styles.carouselRailGrabbing);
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
      rail.classList.remove(styles.carouselRailGrabbing);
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

  return (
    <div ref={trackRef} className={styles.carouselTrack}>
      <section ref={stageRef} className={styles.carouselStage}>
        <div
          ref={headRef}
          className={`${styles.capInner} ${styles.capHeader} ${
            headVisible ? styles.visibleUp : styles.hiddenUp
          }`}
        >
          <h2 className={styles.capHeading}>
            <span className={styles.capWordAccent}>
              {service.sectionHeadingFirst}
            </span>{" "}
            <span className={styles.capWordBlue}>
              {service.sectionHeadingBlue}
            </span>
          </h2>
        </div>

        <div className={styles.carouselWrap}>
          <div ref={viewportRef} className={styles.carouselViewport}>
            <div ref={railRef} className={styles.carouselRail}>
            {service.cards.map((card) => (
              <article key={card.num} className={styles.carouselCard}>
                <span className={styles.capWatermark}>{card.num}</span>
                <div className={styles.capBody}>
                  <h3 className={styles.capTitle}>{card.title}</h3>
                  <p className={styles.capDesc}>{card.description}</p>
                </div>
                {card.showArrow && (
                  <div className={styles.capFooter}>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      aria-label={`Learn more about ${card.title}`}
                      className={styles.capArrow}
                    >
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                )}
              </article>
            ))}
            </div>
          </div>
        </div>

        <div className={styles.carouselHint}>
          <span>Scroll or drag to explore</span>
          <div className={styles.progTrack}>
            <i ref={progRef} className={styles.progFill} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function ServiceDetailView({ service }: { service: ServiceDetailData }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  const { ref: capRef, visible: capVisible } = useReveal<HTMLElement>(0.15);
  const { ref: erpRef, visible: erpVisible } = useReveal<HTMLElement>(0.15);
  const { ref: ctaRef, visible: ctaVisible } = useReveal<HTMLElement>(0.18);

  useEffect(() => {
    setHeroReady(true);
  }, []);

  const isCarousel = service.cards.length > 3;

  return (
    <AppLayout>
      <div className={styles.pageRoot}>
        {/* Hero */}
        <div id="top" className={styles.heroOuter}>
          <section className={styles.hero}>
            <Navbar onOpenContact={() => setContactOpen(true)} />

            <div className={styles.heroGrid}>
              <div>
                <div
                  className={`${styles.revealItem} ${styles.eyebrowPill} ${
                    heroReady ? styles.visibleUp : styles.hiddenUp
                  }`}
                >
                  <i />
                  {service.eyebrow}
                </div>

                <h1
                  className={`${styles.revealItem} ${styles.heroHeadline} ${
                    heroReady
                      ? `${styles.visibleUp} ${styles.delay100}`
                      : styles.hiddenUp
                  }`}
                >
                  {service.headlineBefore}
                  <span className={styles.heroHeadlineBlue}>
                    {service.headlineBlue}
                  </span>
                  {service.headlineAfter || ""}
                </h1>

                <p
                  className={`${styles.revealItem} ${styles.heroLead} ${
                    heroReady
                      ? `${styles.visibleUp} ${styles.delay200}`
                      : styles.hiddenUp
                  }`}
                >
                  {service.lead}
                </p>
              </div>

              <div
                className={`${styles.revealItem} ${styles.heroMediaCard} ${
                  heroReady
                    ? `${styles.visibleUp} ${styles.delay100}`
                    : styles.hiddenUp
                }`}
              >
                <img
                  src={service.heroImage}
                  alt={service.eyebrow}
                  className={styles.heroMediaImg}
                />
              </div>
            </div>
          </section>
        </div>

        {/* Capabilities: Static 3-Card Grid or Scroll-Driven Carousel */}
        {isCarousel ? (
          <CapabilitiesCarousel
            service={service}
            onOpenContact={() => setContactOpen(true)}
          />
        ) : (
          <section ref={capRef} className={styles.capSection}>
            <div className={styles.capInner}>
              <div
                className={`${styles.capHeader} ${
                  capVisible ? styles.visibleUp : styles.hiddenUp
                }`}
              >
                <h2 className={styles.capHeading}>
                  {service.sectionHeadingFlipped ? (
                    <>
                      <span
                        className={`${styles.capWordAccent} ${styles.capWordBlue}`}
                      >
                        {service.sectionHeadingFirst}
                      </span>{" "}
                      <span>{service.sectionHeadingBlue}</span>
                    </>
                  ) : (
                    <>
                      <span className={styles.capWordAccent}>
                        {service.sectionHeadingFirst}
                      </span>{" "}
                      <span className={styles.capWordBlue}>
                        {service.sectionHeadingBlue}
                      </span>
                    </>
                  )}
                </h2>
              </div>

              <div className={styles.capGrid}>
                {service.cards.map((card, idx) => (
                  <article
                    key={card.num}
                    className={`${styles.capCard} ${
                      capVisible
                        ? `${styles.visibleUp} ${CARD_DELAYS[idx]}`
                        : styles.hiddenUp
                    }`}
                  >
                    <span className={styles.capWatermark}>{card.num}</span>
                    <div className={styles.capBody}>
                      <h3 className={styles.capTitle}>{card.title}</h3>
                      <p className={styles.capDesc}>{card.description}</p>
                    </div>
                    {card.showArrow && (
                      <div className={styles.capFooter}>
                        <button
                          type="button"
                          onClick={() => setContactOpen(true)}
                          aria-label={`Learn more about ${card.title}`}
                          className={styles.capArrow}
                        >
                          <ArrowUpRight size={16} />
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Optional ERP Platforms Strip (Service 12) */}
        {service.erpPlatformIntro && (
          <section ref={erpRef} className={styles.erpSection}>
            <p
              className={`${styles.erpIntro} ${
                erpVisible ? styles.visibleUp : styles.hiddenUp
              }`}
            >
              <span className={styles.erpBlueStart}>
                {service.erpPlatformIntro.blueStart}
              </span>
              <span className={styles.erpDarkMid}>
                {service.erpPlatformIntro.darkMid}
              </span>
              {service.erpPlatformIntro.rest}
            </p>

            <div className={styles.erpGrid}>
              {service.erpPlatformIntro.partners.map((partner, idx) => (
                <div
                  key={partner.name}
                  className={`${styles.erpCard} ${
                    erpVisible
                      ? `${styles.visibleUp} ${ERP_DELAYS[idx]}`
                      : styles.hiddenUp
                  }`}
                >
                  <img
                    src={partner.src}
                    alt={partner.name}
                    className={styles.erpLogo}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tailored Dark-Blue CTA Banner */}
        <section ref={ctaRef} className={styles.ctaSection}>
          <div
            className={`${styles.ctaBanner} ${
              ctaVisible ? styles.visibleUp : styles.hiddenUp
            }`}
          >
            <div className={styles.ctaGrid}>
              <div>
                <span className={styles.ctaEyebrow}>
                  <i />
                  let’s build what’s next
                </span>

                <h2 className={styles.ctaHeading}>
                  {service.ctaHeadlineBefore}
                  <span>{service.ctaHeadlineAccent}</span>
                  {service.ctaHeadlineAfter || ""}
                </h2>

                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className={styles.ctaBtn}
                >
                  {service.ctaButtonText}
                  <span className={styles.ctaBtnIcon}>
                    <ArrowUpRight size={16} />
                  </span>
                </button>
              </div>

              <InteractiveOrbitStage
                visible={ctaVisible}
                onCenterClick={() => setContactOpen(true)}
                variant="contact"
              />
            </div>
          </div>
        </section>

        <Footer onOpenContact={() => setContactOpen(true)} />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
