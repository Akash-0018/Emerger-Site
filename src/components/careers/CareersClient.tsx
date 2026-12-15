"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ApplicationModal } from "./ApplicationModal";
import {
  CAREERS_HERO,
  CULTURE_CARDS,
  JOB_OPENINGS,
  ROLE_CATEGORIES,
  type JobOpening,
} from "@/data/careersData";
import { useReveal } from "@/hooks/useReveal";
import styles from "./CareersClient.module.scss";

export function CareersClient() {
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [applicationRole, setApplicationRole] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<JobOpening | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All roles");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [locationFilter, setLocationFilter] = useState<string>("All Location");
  const [typeFilter, setTypeFilter] = useState<string>("All Type");

  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: cultureRef, visible: cultureVisible } =
    useReveal<HTMLElement>(0.08);
  const { ref: jobsRef, visible: jobsVisible } = useReveal<HTMLElement>(0.06);
  const { ref: bannerRef, visible: bannerVisible } =
    useReveal<HTMLDivElement>(0.1);

  const openContact = () => setContactOpen(true);

  const locations = useMemo(
    () => ["All Location", ...Array.from(new Set(JOB_OPENINGS.map((j) => j.location)))],
    []
  );
  const types = useMemo(
    () => ["All Type", ...Array.from(new Set(JOB_OPENINGS.map((j) => j.type)))],
    []
  );

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOB_OPENINGS.filter((job) => {
      if (activeCategory !== "All roles" && job.category !== activeCategory) {
        return false;
      }
      if (locationFilter !== "All Location" && job.location !== locationFilter) {
        return false;
      }
      if (typeFilter !== "All Type" && job.type !== typeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery, locationFilter, typeFilter]);

  const scrollToOpenings = () => {
    const el = document.getElementById("openings");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        {/* Hero Section */}
        <section ref={heroRef} className={styles.heroSection}>
          <div
            className={`${styles.heroBannerWrap} ${
              heroVisible ? styles.revealVisible : styles.revealHidden
            }`}
          >
            <img
              src={CAREERS_HERO.heroImage}
              alt={CAREERS_HERO.heroImageAlt}
              className={styles.heroImage}
            />
            <div className={styles.heroFade} aria-hidden="true" />
          </div>

          <div
            className={`${styles.heroTextWrap} ${
              heroVisible ? styles.revealVisible : styles.revealHidden
            } ${styles.delay1}`}
          >
            <span className={styles.badge}>
              <span className={styles.badgeBar} aria-hidden="true" />
              {CAREERS_HERO.badge}
            </span>

            <h1 className={styles.heroHeading}>
              {CAREERS_HERO.titlePrefix}{" "}
              <span className={styles.headingBlue}>
                {CAREERS_HERO.titleHighlight}
              </span>
            </h1>

            <p className={styles.heroDesc}>{CAREERS_HERO.description}</p>

            <button
              type="button"
              onClick={scrollToOpenings}
              className={styles.heroCtaBtn}
            >
              {CAREERS_HERO.ctaLabel}
              <ArrowUpRight size={16} />
            </button>
          </div>
        </section>

        {/* Culture 2x2 Bento */}
        <section ref={cultureRef} className={styles.cultureSection}>
          <div className={styles.containerWide}>
            <div className={styles.cultureGrid}>
              {CULTURE_CARDS.map((card, idx) => (
                <article
                  key={card.title}
                  className={`${styles.cultureCard} ${
                    cultureVisible ? styles.revealVisible : styles.revealHidden
                  } ${styles[`delay${Math.min(idx, 3)}`] ?? ""}`}
                >
                  <div className={styles.cultureImgWrap}>
                    <img
                      src={card.image}
                      alt={card.alt}
                      className={styles.cultureImg}
                    />
                  </div>
                  <div className={styles.cultureBody}>
                    <h2 className={styles.cultureTitle}>{card.title}</h2>
                    <p className={styles.cultureDesc}>{card.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Current Openings */}
        <section id="openings" ref={jobsRef} className={styles.jobsSection}>
          <div className={styles.containerWide}>
            <div
              className={`${styles.jobsHeader} ${
                jobsVisible ? styles.revealVisible : styles.revealHidden
              }`}
            >
              <h2 className={styles.jobsHeading}>
                <span className={styles.headingWithBar}>
                  <span className={styles.headingTopBar} aria-hidden="true" />
                  Current
                </span>{" "}
                <span className={styles.headingBlue}>Openings</span>
              </h2>
              <p className={styles.jobsSub}>
                Browse roles, filter by what fits you, and apply in a minute.
              </p>
            </div>

            <div
              className={`${styles.filterBar} ${
                jobsVisible ? styles.revealVisible : styles.revealHidden
              } ${styles.delay1}`}
            >
              <div className={styles.filterPills}>
                {ROLE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`${styles.filterPill} ${
                      activeCategory === cat ? styles.filterPillActive : ""
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className={styles.filterControls}>
                <div className={styles.searchWrap}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search roles or skills"
                    aria-label="Search roles or skills"
                    className={styles.searchInput}
                  />
                  <Search size={15} className={styles.searchIcon} />
                </div>

                <div className={styles.selectWrap}>
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    aria-label="Filter by location"
                    className={styles.filterSelect}
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className={styles.selectChevron}
                    aria-hidden="true"
                  />
                </div>

                <div className={styles.selectWrap}>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    aria-label="Filter by employment type"
                    className={styles.filterSelect}
                  >
                    {types.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={15}
                    className={styles.selectChevron}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className={styles.jobsList}>
              {filteredJobs.length === 0 ? (
                <div className={styles.emptyState}>
                  No matching roles found. Try clearing your filters or send us
                  your profile below.
                </div>
              ) : (
                filteredJobs.map((job, idx) => (
                  <article
                    key={job.id}
                    className={`${styles.jobRow} ${
                      jobsVisible ? styles.revealVisible : styles.revealHidden
                    } ${styles[`delay${Math.min(idx, 5)}`] ?? ""}`}
                  >
                    <div className={styles.jobMain}>
                      <span className={styles.jobIconBox} aria-hidden="true">
                        <img
                          src="/media/careers-job-icon.svg"
                          alt=""
                          className={styles.jobIconImg}
                        />
                      </span>
                      <div>
                        <h3 className={styles.jobTitle}>{job.title}</h3>
                        <p className={styles.jobMeta}>
                          {job.location} · {job.type} · {job.experience}
                        </p>
                      </div>
                    </div>

                    <span className={styles.jobPosted}>
                      Posted on{" "}
                      <strong className={styles.jobPostedDate}>
                        {job.postedOn}
                      </strong>
                    </span>

                    <span className={styles.jobCatPill}>{job.category}</span>

                    <div className={styles.jobActions}>
                      <button
                        type="button"
                        onClick={() => setSelectedRole(job)}
                        className={styles.detailsBtn}
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setApplicationRole(job.title)}
                        className={styles.applyBtn}
                      >
                        Apply
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* Bottom CTA Banner */}
            <div
              ref={bannerRef}
              className={`${styles.bottomBanner} ${
                bannerVisible ? styles.revealVisible : styles.revealHidden
              }`}
            >
              <div className={styles.bannerLeft}>
                <span className={styles.bannerIconBox} aria-hidden="true">
                  <img
                    src="/media/careers-role-suitcase.svg"
                    alt=""
                    className={styles.bannerIconImg}
                  />
                </span>
                <div>
                  <h3 className={styles.bannerHeading}>
                    Don’t see your{" "}
                    <span className={styles.bannerHighlight}>role?</span>
                  </h3>
                  <p className={styles.bannerSub}>
                    Send us your profile and we’ll match you with the next
                    opportunity that fits your skills.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setApplicationRole("General application")}
                className={styles.sendProfileBtn}
              >
                Send Profile
                <span className={styles.sendProfileIcon}>
                  <ArrowUpRight size={15} />
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Role Details Modal */}
        {selectedRole && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-modal-title"
            className={styles.modalBackdrop}
            onClick={() => setSelectedRole(null)}
          >
            <div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close role details"
                onClick={() => setSelectedRole(null)}
                className={styles.modalClose}
              >
                <X size={18} />
              </button>

              <span className={styles.jobCatPill}>{selectedRole.category}</span>
              <h3 id="role-modal-title" className={styles.modalTitle}>
                {selectedRole.title}
              </h3>
              <p className={styles.jobMeta}>
                {selectedRole.location} · {selectedRole.type} ·{" "}
                {selectedRole.experience}
              </p>

              <p className={styles.modalSummary}>{selectedRole.summary}</p>

              <h4 className={styles.modalSubheading}>Key Responsibilities</h4>
              <ul className={styles.modalList}>
                {selectedRole.responsibilities.map((r) => (
                  <li key={r} className={styles.modalListItem}>
                    <CheckCircle2 size={15} className={styles.modalCheck} />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.modalSkills}>
                {selectedRole.skills.map((skill) => (
                  <span key={skill} className={styles.skillChip}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => {
                    const roleName = selectedRole.title;
                    setSelectedRole(null);
                    setApplicationRole(roleName);
                  }}
                  className={styles.applyBtn}
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        )}

        <Footer onOpenContact={openContact} />
        <ApplicationModal
          roleTitle={applicationRole}
          onClose={() => setApplicationRole(null)}
        />
        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </div>
    </AppLayout>
  );
}
