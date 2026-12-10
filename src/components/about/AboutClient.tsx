"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Cpu,
  Globe,
  Share2,
  Users,
} from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  ABOUT_HERO,
  EMERGERE_WAY_HEADING,
  EMERGERE_WAY_SLIDES,
  FOUNDER_NOTE,
  HOW_WE_WORK,
  RECOGNITIONS,
} from "@/data/aboutData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./AboutClient.module.scss";

export function AboutClient() {
  const [contactOpen, setContactOpen] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: workRef, visible: workVisible } = useReveal<HTMLElement>(0.1);
  const { ref: founderRef, visible: founderVisible } = useReveal<HTMLElement>(0.08);
  const { ref: wayRef, visible: wayVisible } = useReveal<HTMLElement>(0.02);

  const wayTrackRef = useRef<HTMLDivElement>(null);
  const wayStageRef = useRef<HTMLDivElement>(null);
  const sliderTrackRef = useRef<HTMLDivElement>(null);

  const openContact = () => setContactOpen(true);

  useEffect(() => {
    if (sliderTrackRef.current) {
      sliderTrackRef.current.style.transform = `translate3d(-${
        activeSlideIdx * 100
      }%, 0, 0)`;
    }
  }, [activeSlideIdx]);

  useEffect(() => {
    const track = wayTrackRef.current;
    const stage = wayStageRef.current;
    if (!track || !stage) return;

    const total = EMERGERE_WAY_SLIDES.length;
    const clamp = (v: number, a: number, b: number) =>
      Math.max(a, Math.min(b, v));

    const onScroll = () => {
      if (window.innerWidth < 1024) return;
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / max, 0, 0.9999);
      const nextIdx = Math.min(total - 1, Math.floor(p * total));
      setActiveSlideIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goToSlide = (idx: number) => {
    const track = wayTrackRef.current;
    const stage = wayStageRef.current;
    if (track && stage && window.innerWidth >= 1024) {
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const max = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const targetP = (idx + 0.15) / EMERGERE_WAY_SLIDES.length;
      window.scrollTo({
        top: trackTop + max * Math.min(0.98, targetP),
        behavior: "smooth",
      });
    } else {
      setActiveSlideIdx(idx);
    }
  };

  const prevSlide = () =>
    goToSlide(
      activeSlideIdx === 0 ? EMERGERE_WAY_SLIDES.length - 1 : activeSlideIdx - 1
    );
  const nextSlide = () =>
    goToSlide((activeSlideIdx + 1) % EMERGERE_WAY_SLIDES.length);

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        {/* Hero Section */}
        <section ref={heroRef} className={styles.heroSection}>
          <div className={styles.heroCard}>
            <div className={styles.heroGrid}>
              <div
                className={`${styles.heroContent} ${
                  heroVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <span className={styles.badge}>
                  <span className={styles.badgeBar} aria-hidden="true" />
                  {ABOUT_HERO.badge}
                </span>

                <h1 className={styles.heroHeading}>
                  {ABOUT_HERO.titlePrefix}{" "}
                  <span className={styles.headingBlue}>
                    {ABOUT_HERO.titleHighlight}
                  </span>
                </h1>

                <p className={styles.heroDesc}>{ABOUT_HERO.description}</p>
              </div>

              <div
                className={`${styles.heroOrbitWrap} ${
                  heroVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <div className={styles.orbitRingOuter} aria-hidden="true">
                  <span className={`${styles.orbitDot} ${styles.orbitDotA}`} />
                  <span className={`${styles.orbitDot} ${styles.orbitDotB}`} />
                </div>
                <div className={styles.orbitRingInner} aria-hidden="true">
                  <span className={`${styles.orbitDot} ${styles.orbitDotC}`} />
                  <span className={`${styles.orbitDot} ${styles.orbitDotD}`} />
                </div>

                <span className={`${styles.orbitNode} ${styles.nodeTopLeft}`}>
                  <span className={styles.orbitNodeInner}>
                    <Users size={18} />
                  </span>
                </span>
                <span className={`${styles.orbitNode} ${styles.nodeTopRight}`}>
                  <span className={styles.orbitNodeInner}>
                    <Cpu size={18} />
                  </span>
                </span>
                <span className={`${styles.orbitNode} ${styles.nodeBotLeft}`}>
                  <span className={styles.orbitNodeInner}>
                    <Globe size={18} />
                  </span>
                </span>
                <span className={`${styles.orbitNode} ${styles.nodeBotRight}`}>
                  <span className={styles.orbitNodeInner}>
                    <Share2 size={18} />
                  </span>
                </span>

                <div className={styles.centerLogoHalo}>
                  <div className={styles.centerLogoCircle}>
                    <div className={styles.centerLogoSquare}>
                      <img
                        src="/media/about-hero-emblem.png"
                        alt="Emergere"
                        className={styles.centerLogoMark}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section ref={workRef} className={styles.workSection}>
          <div className={styles.containerWide}>
            <div
              className={`${styles.sectionHeader} ${
                workVisible ? styles.revealVisible : styles.revealHidden
              }`}
            >
              <h2 className={styles.sectionHeading}>
                <span className={styles.headingWithBar}>
                  <span className={styles.headingTopBar} aria-hidden="true" />
                  {HOW_WE_WORK.titlePrefix}
                </span>{" "}
                <span className={styles.headingBlue}>
                  {HOW_WE_WORK.titleHighlight}
                </span>
              </h2>
            </div>

            <div className={styles.workGrid}>
              <div
                className={`${styles.workDiagramWrap} ${
                  workVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <img
                  src={HOW_WE_WORK.diagramImage}
                  alt="How we work — Understand, Discover, Build, Scale, Deliver"
                  className={styles.workDiagramImg}
                />
              </div>

              <div
                className={`${styles.workCopyCol} ${
                  workVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <p className={styles.workDesc}>{HOW_WE_WORK.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder / CEO Note & Recognition */}
        <section ref={founderRef} className={styles.founderSection}>
          <div className={styles.containerWide}>
            <div className={styles.founderGrid}>
              <div
                className={`${styles.founderNoteCol} ${
                  founderVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingWithBar}>
                    <span className={styles.headingTopBar} aria-hidden="true" />
                    {FOUNDER_NOTE.titlePrefix}
                  </span>{" "}
                  <span className={styles.headingBlue}>
                    {FOUNDER_NOTE.titleHighlight}
                  </span>
                </h2>

                <p className={styles.founderBody}>{FOUNDER_NOTE.body}</p>

                <blockquote className={styles.quoteCard}>
                  <p className={styles.quoteText}>{FOUNDER_NOTE.quote}</p>
                </blockquote>

                <div className={styles.founderMeta}>
                  <span className={styles.founderAuthor}>
                    {FOUNDER_NOTE.author}
                  </span>
                  <Link
                    href={FOUNDER_NOTE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Founder LinkedIn"
                    className={styles.linkedinBtn}
                  >
                    in
                  </Link>
                </div>
              </div>

              <div
                className={`${styles.founderPortraitCol} ${
                  founderVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <div className={styles.portraitStage}>
                  <img
                    src="/media/about-founder-bg.png"
                    alt=""
                    aria-hidden="true"
                    className={styles.portraitBlueBg}
                  />
                  <img
                    src={FOUNDER_NOTE.portraitPlaceholder}
                    alt="Gowrishanker Viswanathan — Founder / CEO"
                    className={styles.portraitImg}
                  />
                  <div className={styles.founderPill}>
                    <span className={styles.founderPillRole}>
                      {FOUNDER_NOTE.roleTitle}
                    </span>
                    <span className={styles.founderPillOrg}>
                      {FOUNDER_NOTE.roleOrg}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recognition Cards */}
            <div className={styles.awardsGrid}>
              <article
                className={`${styles.awardFeaturedCard} ${
                  founderVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <div className={styles.awardFeaturedVisual}>
                  <img
                    src={RECOGNITIONS.featured.image}
                    alt={RECOGNITIONS.featured.title}
                    className={styles.awardFeaturedImg}
                  />
                  <span className={styles.ribbonBadge} aria-hidden="true">
                    <Award size={18} />
                  </span>
                </div>

                <div className={styles.awardFeaturedBody}>
                  <span className={styles.awardPill}>
                    <i className={styles.awardDot} />
                    {RECOGNITIONS.featured.pill}
                  </span>
                  <h3 className={styles.awardTitle}>
                    {RECOGNITIONS.featured.title}
                  </h3>
                  <p className={styles.awardSubtitle}>
                    {RECOGNITIONS.featured.subtitle}
                  </p>
                  <p className={styles.awardNote}>
                    {RECOGNITIONS.featured.note}
                  </p>
                </div>
              </article>

              <div className={styles.awardsRightCol}>
                {RECOGNITIONS.secondary.map((item, idx) => (
                  <article
                    key={item.title}
                    className={`${styles.awardSideCard} ${
                      founderVisible
                        ? styles.revealVisible
                        : styles.revealHidden
                    } ${idx === 0 ? styles.delay1 : styles.delay2}`}
                  >
                    <div className={styles.awardSideThumb}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className={styles.awardSideImg}
                      />
                      <span className={styles.ribbonBadgeSmall} aria-hidden="true">
                        <Award size={15} />
                      </span>
                    </div>

                    <div className={styles.awardSideBody}>
                      <span className={styles.awardPill}>
                        <i className={styles.awardDot} />
                        {item.pill}
                      </span>
                      <h3 className={styles.awardTitle}>{item.title}</h3>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work, the Emergere Way */}
        <section ref={wayRef} className={styles.waySection}>
          <div ref={wayTrackRef} className={styles.wayStickyTrack}>
            <div ref={wayStageRef} className={styles.wayStickyStage}>
              <div className={styles.containerWide}>
                <div className={styles.wayContainer}>
                  <div
                    className={`${styles.wayHeader} ${
                      wayVisible ? styles.revealVisible : styles.revealHidden
                    }`}
                  >
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.headingWithBar}>
                        <span
                          className={styles.headingTopBar}
                          aria-hidden="true"
                        />
                        {EMERGERE_WAY_HEADING.titlePrefix}
                      </span>{" "}
                      <span className={styles.headingBlue}>
                        {EMERGERE_WAY_HEADING.titleHighlight}
                      </span>
                    </h2>
                    <p className={styles.wayDesc}>
                      {EMERGERE_WAY_HEADING.description}
                    </p>
                  </div>

                  <div
                    className={`${styles.wayShowcase} ${
                      wayVisible ? styles.revealVisible : styles.revealHidden
                    } ${styles.delay1}`}
                  >
                    <div ref={sliderTrackRef} className={styles.waySliderTrack}>
                      {EMERGERE_WAY_SLIDES.map((slide) => (
                        <div key={slide.num} className={styles.waySlideItem}>
                          {slide.bannerImage ? (
                            <div className={styles.wayBannerWrap}>
                              <img
                                src={slide.bannerImage}
                                alt={`${slide.num} ${slide.title}`}
                                className={styles.wayBannerImg}
                              />
                              {(slide.overlayPhotos || slide.overlayPhoto) && (
                                <div className={styles.wayOverlaySlot}>
                                  {slide.overlayPhotos ? (
                                    <div className={styles.wayOverlayTriple}>
                                      {slide.overlayPhotos.map((src, idx) => (
                                        <img
                                          key={src}
                                          src={src}
                                          alt={`${slide.title} badge ${idx + 1}`}
                                          className={styles.wayOverlayTripleImg}
                                        />
                                      ))}
                                    </div>
                                  ) : (
                                    slide.overlayPhoto && (
                                      <img
                                        src={slide.overlayPhoto}
                                        alt={slide.title}
                                        className={styles.wayOverlayImg}
                                      />
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className={styles.wayCustomSlide}>
                              <div
                                className={styles.wayOrbitRings}
                                aria-hidden="true"
                              />
                              <div className={styles.waySlideLeft}>
                                <span
                                  className={styles.wayPinLine}
                                  aria-hidden="true"
                                />
                                <span
                                  className={styles.wayPin}
                                  aria-hidden="true"
                                />
                                <span className={styles.wayNum}>
                                  {slide.num}
                                </span>
                                <h3 className={styles.waySlideTitle}>
                                  {slide.title}
                                </h3>
                              </div>
                              <div className={styles.waySlidePhotoWrap}>
                                {slide.overlayPhoto && (
                                  <img
                                    src={slide.overlayPhoto}
                                    alt={slide.title}
                                    className={styles.waySlidePhoto}
                                  />
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={styles.wayControls}>
                    <div className={styles.wayDots}>
                      {EMERGERE_WAY_SLIDES.map((s, idx) => (
                        <button
                          key={s.num}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          aria-label={`Slide ${s.num}: ${s.title}`}
                          className={`${styles.wayDot} ${
                            idx === activeSlideIdx ? styles.wayDotActive : ""
                          }`}
                        />
                      ))}
                    </div>

                    <div className={styles.wayArrows}>
                      <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous slide"
                        className={styles.wayArrowBtn}
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className={styles.wayArrowBtn}
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer onOpenContact={openContact} />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
