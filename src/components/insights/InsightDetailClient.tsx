"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  type InsightCategoryData,
  type InsightEntry,
} from "@/data/insightsData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./InsightDetailClient.module.scss";

interface InsightDetailClientProps {
  insight: InsightCategoryData;
}

interface HeroOrbitIconItem {
  src: string;
  offsetClass: string;
  delayClass: string;
}

const HERO_ORBIT_ICONS: HeroOrbitIconItem[] = [
  {
    src: "/media/insight-cs-folder.svg",
    offsetClass: styles.orbitNodeOffsetLow,
    delayClass: styles.orbitNodeDelay0,
  },
  {
    src: "/media/insight-cs-chart.svg",
    offsetClass: styles.orbitNodeOffsetHigh,
    delayClass: styles.orbitNodeDelay1,
  },
  {
    src: "/media/insight-cs-bulb.svg",
    offsetClass: styles.orbitNodeOffsetLow,
    delayClass: styles.orbitNodeDelay2,
  },
  {
    src: "/media/insight-cs-award.svg",
    offsetClass: styles.orbitNodeOffsetHigh,
    delayClass: styles.orbitNodeDelay3,
  },
];

const ITEMS_PER_PAGE = 5;

interface OrbitDotSpec {
  id: string;
  trackId: "insight-orbit-outer" | "insight-orbit-inner";
  dur: string;
  begin: string;
}

const ORBITING_DOTS: OrbitDotSpec[] = [
  { id: "dot-o1", trackId: "insight-orbit-outer", dur: "16s", begin: "0s" },
  { id: "dot-o2", trackId: "insight-orbit-outer", dur: "16s", begin: "-4s" },
  { id: "dot-o3", trackId: "insight-orbit-outer", dur: "16s", begin: "-8s" },
  { id: "dot-o4", trackId: "insight-orbit-outer", dur: "16s", begin: "-12s" },
  { id: "dot-i1", trackId: "insight-orbit-inner", dur: "12s", begin: "-2s" },
  { id: "dot-i2", trackId: "insight-orbit-inner", dur: "12s", begin: "-8s" },
];

function OrbitingDotsDefsAndLayer() {
  return (
    <>
      <defs>
        <path
          id="insight-orbit-outer"
          d="M 12,110 A 268,102 0 1,1 548,110 A 268,102 0 1,1 12,110 Z"
        />
        <path
          id="insight-orbit-inner"
          d="M 80,110 A 200,62 0 1,1 480,110 A 200,62 0 1,1 80,110 Z"
        />
      </defs>
      {ORBITING_DOTS.map((dot) => (
        <g key={dot.id} className={styles.orbitDotGroup}>
          <circle cx="0" cy="0" r="7.5" className={styles.orbitDotHalo} />
          <circle cx="0" cy="0" r="3.2" className={styles.orbitDotCore} />
          <animateMotion
            dur={dot.dur}
            begin={dot.begin}
            repeatCount="indefinite"
          >
            <mpath href={`#${dot.trackId}`} />
          </animateMotion>
        </g>
      ))}
    </>
  );
}

function getPaginationItems(
  currentPage: number,
  totalPages: number
): (number | "ellipsis")[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }
  const items: (number | "ellipsis")[] = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  if (start > 2) items.push("ellipsis");
  for (let page = start; page <= end; page += 1) {
    items.push(page);
  }
  if (end < totalPages - 1) items.push("ellipsis");
  items.push(totalPages);
  return items;
}

interface InsightArticleRowProps {
  entry: InsightEntry;
  onReadMore: (entry: InsightEntry) => void;
}

function InsightArticleRow({ entry, onReadMore }: InsightArticleRowProps) {
  const { ref, visible } = useReveal<HTMLElement>(0.1);

  return (
    <article
      ref={ref}
      className={`${styles.articleRow} ${
        visible ? styles.revealVisible : styles.revealHidden
      }`}
    >
      <div className={styles.articleThumbWrap}>
        <img
          src={entry.image}
          alt={entry.title}
          className={styles.articleThumbImg}
        />
      </div>

      <div className={styles.articleBody}>
        <h2 className={styles.articleTitle}>{entry.title}</h2>
        {(entry.date || entry.readTime) && (
          <div className={styles.articleMetaRow}>
            {entry.authorAvatar && (
              <img
                src={entry.authorAvatar}
                alt=""
                aria-hidden="true"
                className={styles.articleAuthorAvatar}
              />
            )}
            <p className={styles.articleMeta}>
              {entry.date}
              {entry.date && entry.readTime ? "\u00A0\u00A0|\u00A0\u00A0" : ""}
              {entry.readTime}
            </p>
          </div>
        )}
        <p className={styles.articleSummary}>{entry.summary}</p>
        <button
          type="button"
          onClick={() => onReadMore(entry)}
          className={styles.readMoreBtn}
        >
          Read More
        </button>
      </div>
    </article>
  );
}

export function InsightDetailClient({ insight }: InsightDetailClientProps) {
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [selectedEntry, setSelectedEntry] = useState<InsightEntry | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const heroBannerRef = useRef<HTMLDivElement>(null);
  const heroOrbitRef = useRef<HTMLDivElement>(null);
  const articlesSectionRef = useRef<HTMLElement>(null);

  const openContact = () => setContactOpen(true);

  const totalPages = Math.max(
    1,
    Math.ceil(insight.entries.length / ITEMS_PER_PAGE)
  );
  const visibleEntries = insight.entries.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  const paginationItems = getPaginationItems(currentPage, totalPages);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    articlesSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [insight.slug]);

  useEffect(() => {
    if (!selectedEntry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedEntry(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedEntry]);

  useEffect(() => {
    const card = heroBannerRef.current;
    const orbit = heroOrbitRef.current;
    if (!card || !orbit) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let nx = 0;
    let ny = 0;
    let tx = 0;
    let ty = 0;
    let dragX = 0;
    let dragY = 0;
    let targetDragX = 0;
    let targetDragY = 0;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let rafId = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (isDragging) {
        targetDragX = Math.max(-28, Math.min(28, (e.clientX - startX) * 0.35));
        targetDragY = Math.max(-20, Math.min(20, (e.clientY - startY) * 0.35));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
      targetDragX = 0;
      targetDragY = 0;
    };

    const onPointerLeave = () => {
      isDragging = false;
      nx = 0;
      ny = 0;
      targetDragX = 0;
      targetDragY = 0;
    };

    orbit.addEventListener("pointerdown", onPointerDown);
    card.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    card.addEventListener("pointerleave", onPointerLeave);

    const runOrbitTilt = () => {
      tx += (nx - tx) * 0.08;
      ty += (ny - ty) * 0.08;
      dragX += (targetDragX - dragX) * 0.12;
      dragY += (targetDragY - dragY) * 0.12;
      orbit.style.transform = `perspective(900px) rotateX(${(-ty * 7).toFixed(
        2
      )}deg) rotateY(${(tx * 9).toFixed(2)}deg) translate3d(${(
        tx * 10 +
        dragX
      ).toFixed(1)}px, ${(ty * 8 + dragY).toFixed(1)}px, 0)`;
      rafId = requestAnimationFrame(runOrbitTilt);
    };

    rafId = requestAnimationFrame(runOrbitTilt);

    return () => {
      cancelAnimationFrame(rafId);
      orbit.removeEventListener("pointerdown", onPointerDown);
      card.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      card.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        {/* Hero Section */}
        <section ref={heroRef} className={styles.heroSection}>
          <div
            ref={heroBannerRef}
            className={`${styles.heroBanner} ${
              heroVisible ? styles.revealVisible : styles.revealHidden
            }`}
          >
            <div className={styles.heroLeft}>
              <h1 className={styles.heroTitle}>
                <span className={styles.heroBar} aria-hidden="true" />
                {insight.badge}
              </h1>
            </div>

            <div ref={heroOrbitRef} className={styles.heroOrbitWrap}>
              {insight.slug === "blogs" ? (
                <>
                  <svg
                    viewBox="0 0 560 220"
                    className={styles.orbitBackdropSvg}
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="272"
                      ry="102"
                      className={styles.orbitEllipseOuter}
                    />
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="200"
                      ry="62"
                      className={styles.orbitEllipseInner}
                    />
                    <line
                      x1="96"
                      y1="118"
                      x2="180"
                      y2="112"
                      className={styles.orbitZigzagLine}
                    />
                    <line
                      x1="372"
                      y1="96"
                      x2="452"
                      y2="74"
                      className={styles.orbitZigzagLine}
                    />
                    <line
                      x1="372"
                      y1="124"
                      x2="452"
                      y2="148"
                      className={styles.orbitZigzagLine}
                    />

                    <OrbitingDotsDefsAndLayer />
                  </svg>

                  <div className={styles.blogsHeroStage}>
                    <span
                      className={`${styles.orbitNode} ${styles.orbitNodeDelay0}`}
                    >
                      <span className={styles.orbitNodeInner}>
                        <img
                          src="/media/insight-blog-edit.svg"
                          alt=""
                          aria-hidden="true"
                          className={styles.orbitNodeImg}
                        />
                      </span>
                    </span>

                    <div className={styles.blogPreviewWrap} aria-hidden="true">
                      <div className={styles.blogPreviewCard}>
                        <div className={styles.blogPreviewTop}>
                          <span className={styles.blogPreviewIconBox}>
                            <img
                              src="/media/insight-blog-doc.svg"
                              alt=""
                              className={styles.blogPreviewIconImg}
                            />
                          </span>
                          <div className={styles.blogPreviewHeadLines}>
                            <span className={styles.blogPreviewTitleBar} />
                            <span className={styles.blogPreviewSubBar} />
                          </div>
                        </div>
                        <div className={styles.blogPreviewBodyLines}>
                          <span className={styles.blogPreviewLineWide} />
                          <span className={styles.blogPreviewLineMid} />
                        </div>
                        <span className={styles.blogPreviewPill} />
                      </div>
                    </div>

                    <div className={styles.blogsRightStack}>
                      <span
                        className={`${styles.orbitNode} ${styles.orbitNodeDelay1}`}
                      >
                        <span className={styles.orbitNodeInner}>
                          <img
                            src="/media/insight-blog-bookmark.svg"
                            alt=""
                            aria-hidden="true"
                            className={styles.orbitNodeImg}
                          />
                        </span>
                      </span>
                      <span
                        className={`${styles.orbitNode} ${styles.orbitNodeDelay2}`}
                      >
                        <span className={styles.orbitNodeInner}>
                          <img
                            src="/media/insight-blog-comment.svg"
                            alt=""
                            aria-hidden="true"
                            className={styles.orbitNodeImg}
                          />
                        </span>
                      </span>
                    </div>
                  </div>
                </>
              ) : insight.slug === "white-paper" ? (
                <>
                  <svg
                    viewBox="0 0 560 220"
                    className={styles.orbitBackdropSvg}
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="268"
                      ry="102"
                      className={styles.orbitEllipseOuter}
                    />
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="196"
                      ry="62"
                      className={styles.orbitEllipseInner}
                    />
                    <line
                      x1="128"
                      y1="112"
                      x2="215"
                      y2="112"
                      className={styles.orbitZigzagLine}
                    />
                    <line
                      x1="345"
                      y1="112"
                      x2="432"
                      y2="112"
                      className={styles.orbitZigzagLine}
                    />

                    <OrbitingDotsDefsAndLayer />
                  </svg>

                  <div className={styles.wpHeroStage}>
                    <span
                      className={`${styles.orbitNode} ${styles.orbitNodeDelay0}`}
                    >
                      <span className={styles.orbitNodeInner}>
                        <img
                          src="/media/insight-wp-search.svg"
                          alt=""
                          aria-hidden="true"
                          className={styles.orbitNodeImg}
                        />
                      </span>
                    </span>

                    <div className={styles.wpPreviewWrap} aria-hidden="true">
                      <div className={styles.wpPreviewCard}>
                        <div className={styles.wpPreviewTop}>
                          <span className={styles.wpPreviewIconBox} />
                          <div className={styles.wpPreviewHeadLines}>
                            <span className={styles.wpPreviewTitleBar} />
                            <span className={styles.wpPreviewSubBar} />
                          </div>
                        </div>

                        <div className={styles.wpChartBars}>
                          <span className={`${styles.wpBar} ${styles.wpBar1}`} />
                          <span className={`${styles.wpBar} ${styles.wpBar2}`} />
                          <span className={`${styles.wpBar} ${styles.wpBar3}`} />
                          <span className={`${styles.wpBar} ${styles.wpBar4}`} />
                        </div>

                        <div className={styles.wpPreviewFootLines}>
                          <span className={styles.wpPreviewFootLineWide} />
                          <span className={styles.wpPreviewFootLineMid} />
                          <span className={styles.wpPreviewFootPill} />
                        </div>
                      </div>
                    </div>

                    <span
                      className={`${styles.orbitNode} ${styles.orbitNodeDelay2}`}
                    >
                      <span className={styles.orbitNodeInner}>
                        <img
                          src="/media/insight-wp-shield.svg"
                          alt=""
                          aria-hidden="true"
                          className={styles.orbitNodeImg}
                        />
                      </span>
                    </span>
                  </div>
                </>
              ) : insight.slug === "newsletter" ? (
                <>
                  <svg
                    viewBox="0 0 560 220"
                    className={styles.orbitBackdropSvg}
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="268"
                      ry="102"
                      className={styles.orbitEllipseOuter}
                    />
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="196"
                      ry="62"
                      className={styles.orbitEllipseInner}
                    />
                    <line
                      x1="108"
                      y1="116"
                      x2="195"
                      y2="116"
                      className={styles.orbitZigzagLine}
                    />
                    <path
                      d="M 355 82 Q 395 46 446 64"
                      fill="none"
                      className={styles.orbitZigzagLine}
                    />
                    <line
                      x1="365"
                      y1="146"
                      x2="446"
                      y2="158"
                      className={styles.orbitZigzagLine}
                    />

                    <OrbitingDotsDefsAndLayer />
                  </svg>

                  <div className={styles.blogsHeroStage}>
                    <span
                      className={`${styles.orbitNode} ${styles.orbitNodeDelay0}`}
                    >
                      <span className={styles.orbitNodeInner}>
                        <img
                          src="/media/insight-nl-bell.svg"
                          alt=""
                          aria-hidden="true"
                          className={styles.orbitNodeImg}
                        />
                      </span>
                    </span>

                    <div className={styles.nlEnvelopeWrap} aria-hidden="true">
                      <svg
                        viewBox="0 0 160 128"
                        className={styles.nlEnvelopeBackSvg}
                        aria-hidden="true"
                      >
                        <path
                          d="M 4 36 L 80 0 L 156 36 Z"
                          className={styles.nlEnvelopeFlapBack}
                        />
                        <path
                          d="M 4 36 L 156 36 L 156 116 Q 156 128 144 128 L 16 128 Q 4 128 4 116 Z"
                          className={styles.nlEnvelopeInterior}
                        />
                      </svg>

                      <div className={styles.nlLetterCard}>
                        <span className={styles.nlLetterBarDark} />
                        <span className={styles.nlLetterBarLight} />
                        <span
                          className={`${styles.nlLetterBarLight} ${styles.nlLetterBarMid}`}
                        />
                        <span
                          className={`${styles.nlLetterBarLight} ${styles.nlLetterBarShort}`}
                        />
                        <span className={styles.nlLetterPill} />
                      </div>

                      <svg
                        viewBox="0 0 160 92"
                        className={styles.nlEnvelopeFrontSvg}
                        aria-hidden="true"
                      >
                        <path
                          d="M 4 4 L 80 54 L 156 4 L 156 80 Q 156 92 144 92 L 16 92 Q 4 92 4 80 Z"
                          className={styles.nlEnvelopeFrontBody}
                        />
                        <path
                          d="M 12 86 L 68 48 M 148 86 L 92 48"
                          className={styles.nlEnvelopeFoldPath}
                        />
                      </svg>
                      <span className={styles.nlEnvelopeSeal} />
                    </div>

                    <div className={styles.nlRightStack}>
                      <span
                        className={`${styles.orbitNode} ${styles.orbitNodeDelay1}`}
                      >
                        <span className={styles.orbitNodeInner}>
                          <img
                            src="/media/insight-nl-send.svg"
                            alt=""
                            aria-hidden="true"
                            className={styles.orbitNodeImg}
                          />
                        </span>
                      </span>
                      <span
                        className={`${styles.orbitNode} ${styles.orbitNodeDelay2}`}
                      >
                        <span className={styles.orbitNodeInner}>
                          <img
                            src="/media/insight-nl-calendar.svg"
                            alt=""
                            aria-hidden="true"
                            className={styles.orbitNodeImg}
                          />
                        </span>
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <svg
                    viewBox="0 0 560 220"
                    className={styles.orbitBackdropSvg}
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="262"
                      ry="94"
                      className={styles.orbitEllipseOuter}
                    />
                    <ellipse
                      cx="280"
                      cy="110"
                      rx="224"
                      ry="70"
                      className={styles.orbitEllipseInner}
                    />
                    <polyline
                      points="135,124 232,96 328,124 425,96"
                      className={styles.orbitZigzagLine}
                    />

                    <OrbitingDotsDefsAndLayer />
                  </svg>

                  <div className={styles.orbitNodesRow}>
                    {HERO_ORBIT_ICONS.map((item, idx) => (
                      <div key={item.src} className={styles.orbitNodeSlot}>
                        <span
                          className={`${styles.orbitNode} ${item.offsetClass} ${item.delayClass}`}
                        >
                          <span className={styles.orbitNodeInner}>
                            <img
                              src={item.src}
                              alt=""
                              aria-hidden="true"
                              className={styles.orbitNodeImg}
                            />
                          </span>
                        </span>
                        {idx < HERO_ORBIT_ICONS.length - 1 && (
                          <span
                            className={styles.zigzagMidDot}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Articles List */}
        <section ref={articlesSectionRef} className={styles.articlesSection}>
          <div className={styles.articlesContainer}>
            <div className={styles.articlesList}>
              {visibleEntries.map((entry) => (
                <InsightArticleRow
                  key={entry.id}
                  entry={entry}
                  onReadMore={setSelectedEntry}
                />
              ))}
            </div>

            <nav
              aria-label="Insights pagination"
              className={styles.paginationBar}
            >
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className={styles.pageBtn}
              >
                <ChevronLeft size={14} />
              </button>

              {paginationItems.map((item, idx) =>
                item === "ellipsis" ? (
                  <span
                    key={`ellipsis-${idx}`}
                    className={styles.pageEllipsis}
                    aria-hidden="true"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    className={`${styles.pageBtn} ${
                      currentPage === item ? styles.pageBtnActive : ""
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className={styles.pageBtn}
              >
                <ChevronRight size={14} />
              </button>
            </nav>
          </div>
        </section>

        {selectedEntry && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="insight-modal-title"
            onClick={() => setSelectedEntry(null)}
            className={styles.modalBackdrop}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={styles.modalCard}
            >
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                aria-label="Close modal"
                className={styles.modalClose}
              >
                <X size={16} />
              </button>

              <span className={styles.modalTag}>{selectedEntry.tag}</span>
              <h3 id="insight-modal-title" className={styles.modalTitle}>
                {selectedEntry.title}
              </h3>
              <p className={styles.modalMeta}>
                {selectedEntry.date} · {selectedEntry.readTime}
              </p>
              <p className={styles.modalSummary}>{selectedEntry.summary}</p>

              <h4 className={styles.modalSubheading}>Key Highlights</h4>
              <ul className={styles.modalList}>
                {selectedEntry.highlights.map((item) => (
                  <li key={item} className={styles.modalListItem}>
                    <CheckCircle2
                      size={15}
                      className={styles.modalCheck}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEntry(null);
                    openContact();
                  }}
                  className={styles.readMoreBtn}
                >
                  Talk to our team
                </button>
              </div>
            </div>
          </div>
        )}

        <Footer onOpenContact={openContact} />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
