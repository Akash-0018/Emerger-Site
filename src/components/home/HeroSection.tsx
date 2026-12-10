"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cloud, Cpu, Database } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { ANIMATION_TIMING } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import styles from "./HeroSection.module.scss";

interface HeroSectionProps {
  onOpenContact: () => void;
}

interface CursorPosition {
  x: number;
  y: number;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pcRefs = useRef<(HTMLDivElement | null)[]>([]);
  const aiBarRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const [da, setDa] = useState(0);
  const [dp, setDp] = useState("0.0");
  const [ai, setAi] = useState(0);
  const [cl, setCl] = useState(0);
  const [donutOffset, setDonutOffset] = useState(276.5);
  const [aiWidth, setAiWidth] = useState(0);

  const [heroReady, setHeroReady] = useState(false);
  const [cursorPos, setCursorPos] = useState<CursorPosition>({ x: 385, y: 120 });
  const [cursorClicking, setCursorClicking] = useState(false);
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);
  const userInteractingRef = useRef(false);

  useEffect(() => {
    if (aiBarRef.current) {
      aiBarRef.current.style.width = `${aiWidth}%`;
    }
  }, [aiWidth]);

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${cursorPos.x}px, ${cursorPos.y}px) scale(${
        cursorClicking ? 0.84 : 1
      })`;
    }
  }, [cursorPos, cursorClicking]);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHeroReady(true);
    const hero = heroRef.current;
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!hero || !wrap || !stage) return;

    let isVisible = true;
    let nx = 0;
    let ny = 0;
    let tx = 0;
    let ty = 0;
    let parallaxRaf = 0;
    const cardDepths = [16, 12, 18, 14];

    const layout = () => {
      const sc = Math.min(1, wrap.clientWidth / 560);
      stage.style.transform = `scale(${sc})`;
      wrap.style.height = `${500 * sc}px`;

      if (video) {
        const hr = hero.getBoundingClientRect();
        const sr = stage.getBoundingClientRect();
        const cx = sr.left + sr.width / 2 - hr.left;
        const cy = sr.top + sr.height / 2 - hr.top;
        const s = Math.max(hr.width / 1920, hr.height / 1080) * 1.05;
        const vw = 1920 * s;
        const vh = 1080 * s;
        let left = Math.min(cx - 0.53 * vw, hr.width * 0.5);
        let top = cy - 0.52 * vh;
        left = Math.max(left, hr.width - vw);
        top = Math.max(hr.height - vh, Math.min(0, top));
        video.style.width = `${vw}px`;
        video.style.height = `${vh}px`;
        video.style.left = `${left}px`;
        video.style.top = `${top}px`;
      }
    };

    layout();
    window.addEventListener("resize", layout);
    const ro = new ResizeObserver(layout);
    ro.observe(wrap);

    if (video && !rm) {
      video.loop = true;
      video.muted = true;
      video.play().catch(() => {});
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        setHeroReady(isVisible);
        if (video && !rm) {
          if (isVisible) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.05 }
    );
    io.observe(hero);

    const onHeroPointerMove = (e: PointerEvent) => {
      if (rm) return;
      const r = hero.getBoundingClientRect();
      nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };

    const onHeroPointerLeave = () => {
      nx = 0;
      ny = 0;
    };

    hero.addEventListener("pointermove", onHeroPointerMove);
    hero.addEventListener("pointerleave", onHeroPointerLeave);

    const runParallax = () => {
      if (!rm && isVisible) {
        tx += (nx - tx) * 0.08;
        ty += (ny - ty) * 0.08;
        if (video) {
          video.style.transform = `translate3d(${(-tx * 12).toFixed(1)}px, ${(-ty * 10).toFixed(1)}px, 0) scale(1.03)`;
        }
        pcRefs.current.forEach((pc, idx) => {
          if (!pc) return;
          const depth = cardDepths[idx] ?? 14;
          pc.style.transform = `translate3d(${(tx * depth).toFixed(1)}px, ${(ty * (depth * 0.85)).toFixed(1)}px, 0)`;
        });
      }
      parallaxRaf = requestAnimationFrame(runParallax);
    };
    if (!rm) {
      parallaxRaf = requestAnimationFrame(runParallax);
    }

    const tourTargets = [
      { x: 450, y: 115 },
      { x: 95, y: 235 },
      { x: 165, y: 418 },
      { x: 455, y: 392 },
    ];
    let tourStep = 0;
    let clickTimeout: ReturnType<typeof setTimeout> | undefined;
    let releaseTimeout: ReturnType<typeof setTimeout> | undefined;

    const runTourStep = () => {
      if (rm || !isVisible || userInteractingRef.current) return;
      const idx = tourStep % tourTargets.length;
      const target = tourTargets[idx];
      setCursorPos(target);

      clickTimeout = setTimeout(() => {
        if (userInteractingRef.current) return;
        setCursorClicking(true);
        setActiveCardIdx(idx);
        releaseTimeout = setTimeout(() => {
          setCursorClicking(false);
          setActiveCardIdx(null);
        }, 420);
      }, 750);

      tourStep += 1;
    };

    const tourStart = setTimeout(runTourStep, 900);
    const tourInterval = !rm
      ? setInterval(runTourStep, ANIMATION_TIMING.CURSOR_TOUR_MS)
      : undefined;

    const animateValue = (
      to: number,
      dec: number,
      setter: (v: number) => void
    ) => {
      if (rm) {
        setter(to);
        return;
      }
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1800);
        const e = 1 - Math.pow(1 - p, 3);
        setter(Number((to * e).toFixed(dec)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    let live = false;
    const liveVals = { da: 85, dp: 2.4, ai: 76, cl: 68 };

    const initTimer = setTimeout(() => {
      animateValue(85, 0, setDa);
      animateValue(2.4, 1, (v) => setDp(v.toFixed(1)));
      animateValue(76, 0, setAi);
      animateValue(68, 0, setCl);
      setDonutOffset(276.5 * 0.15);
      setAiWidth(76);
    }, 300);

    const liveEnableTimer = setTimeout(() => {
      live = true;
    }, 2700);

    const walk = (x: number, lo: number, hi: number) => {
      const delta =
        (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.7 ? 1 : 0);
      return Math.max(lo, Math.min(hi, x + delta));
    };

    const walkInterval = !rm
      ? setInterval(() => {
          if (!live || !isVisible) return;
          liveVals.cl = walk(liveVals.cl, 62, 76);
          liveVals.ai = walk(liveVals.ai, 72, 84);
          liveVals.da = walk(liveVals.da, 83, 89);
          if (Math.random() < 0.4) {
            liveVals.dp = Number((liveVals.dp + 0.1).toFixed(1));
          }
          setCl(liveVals.cl);
          setAi(liveVals.ai);
          setAiWidth(liveVals.ai);
          setDa(liveVals.da);
          setDonutOffset(276.5 * (1 - liveVals.da / 100));
          setDp(liveVals.dp.toFixed(1));
        }, ANIMATION_TIMING.LIVE_WALK_MS)
      : undefined;

    const cardListeners: Array<() => void> = [];
    pcRefs.current.forEach((pc) => {
      const card = pc?.querySelector(`.${styles.card}`);
      if (!(card instanceof HTMLElement)) return;

      const onMove = (e: PointerEvent) => {
        if (rm) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.transform = `rotateX(${((0.5 - py) * 12).toFixed(
          1
        )}deg) rotateY(${((px - 0.5) * 14).toFixed(1)}deg) translateY(-6px)`;
      };
      const onLeave = () => {
        card.style.transform = "";
      };

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      cardListeners.push(() => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
    });

    return () => {
      clearTimeout(initTimer);
      clearTimeout(liveEnableTimer);
      clearTimeout(tourStart);
      if (clickTimeout) clearTimeout(clickTimeout);
      if (releaseTimeout) clearTimeout(releaseTimeout);
      if (tourInterval) clearInterval(tourInterval);
      if (walkInterval) clearInterval(walkInterval);
      cancelAnimationFrame(parallaxRaf);
      hero.removeEventListener("pointermove", onHeroPointerMove);
      hero.removeEventListener("pointerleave", onHeroPointerLeave);
      window.removeEventListener("resize", layout);
      ro.disconnect();
      io.disconnect();
      cardListeners.forEach((fn) => fn());
    };
  }, []);

  return (
    <div id="top" className={styles.outer}>
      <section ref={heroRef} className={styles.hero}>
        <div className={styles.videoWrap}>
          <video
            ref={videoRef}
            src="/media/hero-brain.mp4"
            poster="/media/hero-brain-poster.jpg"
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            onCanPlay={(e) => {
              const v = e.currentTarget;
              if (v.paused) v.play().catch(() => {});
            }}
            onEnded={(e) => {
              const v = e.currentTarget;
              v.currentTime = 0;
              v.play().catch(() => {});
            }}
            className={styles.video}
          />
        </div>

        <Navbar onOpenContact={onOpenContact} />

        <div className={styles.grid}>
          <div>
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
                heroReady ? `${styles.visibleUp} ${styles.delay110}` : styles.hiddenUp
              }`}
            >
              Intelligence is the New Operating Advantage.
              <br />
              We help you build it deliberately. Across Data, AI, Analytics,
              Cloud, ERP and Digital Modernization.
            </p>

            <div
              className={`${styles.revealItem} ${styles.ctaRow} ${
                heroReady ? `${styles.visibleUp} ${styles.delay210}` : styles.hiddenUp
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
            ref={wrapRef}
            onMouseEnter={() => {
              userInteractingRef.current = true;
            }}
            onMouseLeave={() => {
              userInteractingRef.current = false;
            }}
            className={styles.stageWrap}
          >
            <div ref={stageRef} className={styles.stage}>
              <div
                ref={(el) => {
                  pcRefs.current[0] = el;
                }}
                className={`${styles.pc} ${styles.pc0}`}
              >
                <div className={styles.persp}>
                  <div
                    className={`${styles.card} ${
                      activeCardIdx === 0 ? styles.cardActive : ""
                    }`}
                  >
                    <h6 className={styles.cardHeader}>
                      <Cloud className={styles.cardIcon} />
                      Data &amp; Analytics
                      <i className={styles.liveDot} />
                    </h6>
                    <div className={styles.donutWrap}>
                      <svg viewBox="0 0 112 112" className={styles.donutSvg}>
                        <defs>
                          <linearGradient id="heroDonutGrad">
                            <stop offset="0" stopColor="#6fb0ff" />
                            <stop offset="1" stopColor="#1451f5" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="#dbe7ff"
                          strokeWidth="12"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="url(#heroDonutGrad)"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeDasharray="276.5"
                          strokeDashoffset={donutOffset}
                          className={styles.donutValue}
                        />
                      </svg>
                      <div className={styles.donutCenter}>
                        <div>
                          <span className={styles.donutNum}>{da}%</span>
                          <small className={styles.donutSub}>
                            Data Readiness
                          </small>
                        </div>
                      </div>
                    </div>
                    <div className={styles.tagsRow}>
                      <span>Trusted</span>
                      <span>·</span>
                      <span>Unified</span>
                      <span>·</span>
                      <span>Scalable</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                ref={(el) => {
                  pcRefs.current[1] = el;
                }}
                className={`${styles.pc} ${styles.pc1}`}
              >
                <div className={styles.persp}>
                  <div
                    className={`${styles.card} ${
                      activeCardIdx === 1 ? styles.cardActive : ""
                    }`}
                  >
                    <h6 className={styles.cardHeader}>
                      <Database className={styles.cardIcon} />
                      Data Processed
                      <i className={styles.liveDot} />
                    </h6>
                    <div className={styles.metricValue}>
                      {dp} PB
                      <span className={styles.metricUp}>↗ +32%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                ref={(el) => {
                  pcRefs.current[2] = el;
                }}
                className={`${styles.pc} ${styles.pc2}`}
              >
                <div className={styles.persp}>
                  <div
                    className={`${styles.card} ${
                      activeCardIdx === 2 ? styles.cardActive : ""
                    }`}
                  >
                    <h6 className={styles.cardHeader}>
                      <Cpu className={styles.cardIcon} />
                      AI Workloads
                      <span className={styles.aiPercent}>{ai}%</span>
                    </h6>
                    <div className={styles.barTrack}>
                      <i ref={aiBarRef} className={styles.barFill} />
                    </div>
                    <span className={styles.prodChip}>
                      <i className={styles.prodDot} />
                      Models in Production
                    </span>
                  </div>
                </div>
              </div>

              <div
                ref={(el) => {
                  pcRefs.current[3] = el;
                }}
                className={`${styles.pc} ${styles.pc3}`}
              >
                <div className={styles.persp}>
                  <div
                    className={`${styles.card} ${
                      activeCardIdx === 3 ? styles.cardActive : ""
                    }`}
                  >
                    <h6 className={styles.cardHeader}>
                      <Cloud className={styles.cardIcon} />
                      Cloud Usage
                      <i className={styles.liveDot} />
                    </h6>
                    <div className={styles.metricValue}>
                      {cl}%<span className={styles.metricUp}>↗ +18%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div
                ref={cursorRef}
                aria-hidden="true"
                className={styles.cursorWrap}
              >
                {cursorClicking && <span className={styles.cursorRipple} />}
                <svg
                  width="46"
                  height="46"
                  viewBox="0 0 54 54"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.cursorSvg}
                >
                  <defs>
                    <linearGradient
                      id="heroCursorGrad"
                      x1="6"
                      y1="6"
                      x2="46"
                      y2="46"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#CBE0FF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M11 8L46 25L29 30L24 47L11 8Z"
                    fill="url(#heroCursorGrad)"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
