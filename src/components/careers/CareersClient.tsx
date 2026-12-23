"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  FileText,
  Search,
  Trash2,
  UploadCloud,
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
  ROLE_CATEGORIES,
  type JobOpening,
} from "@/data/careersData";
import { useReveal } from "@/hooks/useReveal";
import { API_ROUTES } from "@/lib/routes";
import { getErrorMessage } from "@/utils/errorUtils";
import styles from "./CareersClient.module.scss";

const FILTER_PILLS = [...ROLE_CATEGORIES, "Internship"] as const;
const MAX_RESUME_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i;

interface JobContentBlock {
  type: "heading" | "subheading" | "paragraph" | "bullet" | "subbullet";
  text: string;
}

type CareerJobItem = Omit<JobOpening, "id" | "type"> & {
  id: string | number;
  type: "Full-time" | "Contract" | "Contract-to-hire" | "Internship";
  notice?: string;
  contentBlocks?: JobContentBlock[];
};

export function CareersClient() {
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [applicationRole, setApplicationRole] = useState<string | null>(null);
  const [applicationJobId, setApplicationJobId] = useState<string | number>("940");
  const [selectedRole, setSelectedRole] = useState<CareerJobItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All roles");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [locationFilter, setLocationFilter] = useState<string>("All Location");
  const [typeFilter, setTypeFilter] = useState<string>("All Type");

  const [jobs, setJobs] = useState<CareerJobItem[]>([]);
  const [jobsLoading, setJobsLoading] = useState<boolean>(true);
  const [jobsError, setJobsError] = useState<string>("");

  const [internName, setInternName] = useState("");
  const [internEmail, setInternEmail] = useState("");
  const [internNote, setInternNote] = useState("");
  const [internResume, setInternResume] = useState<File | null>(null);
  const [internSubmitting, setInternSubmitting] = useState(false);
  const [internDone, setInternDone] = useState(false);
  const [internError, setInternError] = useState("");

  useEffect(() => {
    let active = true;
    setJobsError("");
    fetch(API_ROUTES.JOBS, { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { ok?: boolean; jobs?: CareerJobItem[]; error?: string }) => {
        if (!active) return;
        if (data?.ok && Array.isArray(data.jobs)) {
          setJobs(data.jobs);
        } else {
          setJobsError(data?.error || "Unable to load open roles right now.");
        }
      })
      .catch(() => {
        if (active) {
          setJobsError("Unable to load open roles right now. Please try again later.");
        }
      })
      .finally(() => {
        if (active) setJobsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const openApplication = (roleTitle: string, id: string | number = "940") => {
    setApplicationRole(roleTitle);
    setApplicationJobId(id);
  };

  const handleInternFile = (file: File | null) => {
    setInternError("");
    if (!file) {
      setInternResume(null);
      return;
    }
    const validType =
      ALLOWED_MIME_TYPES.has(file.type) || ALLOWED_EXTENSIONS.test(file.name);
    if (!validType) {
      setInternError("Only PDF, DOC, or DOCX files are allowed.");
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setInternError("Resume file must be 10 MB or smaller.");
      return;
    }
    setInternResume(file);
  };

  const handleInternSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInternError("");
    if (!internName.trim() || !internEmail.trim()) {
      setInternError("Please enter your full name and email address.");
      return;
    }
    if (!internResume) {
      setInternError("Please upload your resume (PDF, DOC, or DOCX).");
      return;
    }
    setInternSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("candidateName", internName.trim());
      fd.append("candidateEmail", internEmail.trim());
      fd.append("jobTitle", "Internship");
      fd.append("jobId", "940");
      fd.append("aboutCandidate", internNote.trim());
      fd.append("resume", internResume, internResume.name);

      const res = await fetch(API_ROUTES.CAREERS_APPLY, {
        method: "POST",
        body: fd,
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (!res.ok) {
        throw new Error(data?.error || "Upload failed. Please try again.");
      }
      setInternDone(true);
      setInternName("");
      setInternEmail("");
      setInternNote("");
      setInternResume(null);
    } catch (err) {
      setInternError(getErrorMessage(err));
    } finally {
      setInternSubmitting(false);
    }
  };

  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: cultureRef, visible: cultureVisible } =
    useReveal<HTMLElement>(0.08);
  const { ref: jobsRef, visible: jobsVisible } = useReveal<HTMLElement>(0.06);
  const { ref: bannerRef, visible: bannerVisible } =
    useReveal<HTMLDivElement>(0.1);

  const openContact = () => setContactOpen(true);

  const locations = useMemo(
    () => ["All Location", ...Array.from(new Set(jobs.map((j) => j.location)))],
    [jobs]
  );
  const types = useMemo(
    () => ["All Type", ...Array.from(new Set(jobs.map((j) => j.type)))],
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      if (
        activeCategory !== "All roles" &&
        activeCategory !== "Internship" &&
        job.category !== activeCategory
      ) {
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
        job.location.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [jobs, activeCategory, searchQuery, locationFilter, typeFilter]);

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
                {FILTER_PILLS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setInternDone(false);
                      setInternError("");
                    }}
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
              {activeCategory === "Internship" ? (
                <div className={styles.internshipCard}>
                  {internDone ? (
                    <div className={styles.internSuccess}>
                      <CheckCircle2 size={36} className={styles.internSuccessIcon} />
                      <h3 className={styles.internTitle}>
                        Application Submitted
                      </h3>
                      <p className={styles.internSub}>
                        Thank you for applying for an internship at Emergere.
                        Our talent team will review your resume and reach out
                        soon.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setInternDone(false);
                          setActiveCategory("All roles");
                        }}
                        className={styles.applyBtn}
                      >
                        Back to Open Roles
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className={styles.internHeader}>
                        <div>
                          <h3 className={styles.internTitle}>
                            Internship Application
                          </h3>
                          <p className={styles.internSub}>
                            Share your details and upload your resume (PDF, DOC,
                            or DOCX · max 10 MB).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveCategory("All roles")}
                          className={styles.backToJobsBtn}
                        >
                          <ArrowLeft size={15} />
                          Back to Job List
                        </button>
                      </div>

                      <form
                        onSubmit={handleInternSubmit}
                        className={styles.internForm}
                      >
                        <div className={styles.internRowTwo}>
                          <label className={styles.internField}>
                            <span className={styles.internLabel}>Full name</span>
                            <input
                              required
                              type="text"
                              value={internName}
                              onChange={(e) => setInternName(e.target.value)}
                              placeholder="Your full name"
                              className={styles.internInput}
                            />
                          </label>
                          <label className={styles.internField}>
                            <span className={styles.internLabel}>Email</span>
                            <input
                              required
                              type="email"
                              value={internEmail}
                              onChange={(e) => setInternEmail(e.target.value)}
                              placeholder="you@example.com"
                              className={styles.internInput}
                            />
                          </label>
                        </div>

                        <div className={styles.internField}>
                          <span className={styles.internLabel}>
                            Upload Resume (PDF, DOC, DOCX · max 10 MB)
                          </span>
                          <div className={styles.internDropzone}>
                            {!internResume ? (
                              <>
                                <input
                                  type="file"
                                  accept=".pdf,.doc,.docx"
                                  onChange={(e) =>
                                    handleInternFile(e.target.files?.[0] ?? null)
                                  }
                                  className={styles.internFileInput}
                                  aria-label="Upload internship resume"
                                />
                                <UploadCloud
                                  size={22}
                                  className={styles.internUploadIcon}
                                />
                                <span className={styles.internUploadText}>
                                  Choose file or{" "}
                                  <strong>drag &amp; drop it here</strong>
                                </span>
                              </>
                            ) : (
                              <div className={styles.internFileSelected}>
                                <FileText
                                  size={18}
                                  className={styles.internUploadIcon}
                                />
                                <span className={styles.internFileName}>
                                  {internResume.name}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setInternResume(null)}
                                  aria-label="Remove resume"
                                  className={styles.internRemoveBtn}
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        <label className={styles.internField}>
                          <span className={styles.internLabel}>
                            Short note (optional)
                          </span>
                          <textarea
                            rows={3}
                            value={internNote}
                            onChange={(e) => setInternNote(e.target.value)}
                            placeholder="Tell us about your interests or skills..."
                            className={styles.internTextarea}
                          />
                        </label>

                        {internError && (
                          <p className={styles.internError}>{internError}</p>
                        )}

                        <div className={styles.internActions}>
                          <button
                            type="submit"
                            disabled={internSubmitting}
                            className={styles.applyBtn}
                          >
                            {internSubmitting
                              ? "Uploading..."
                              : "Submit Internship Application"}
                          </button>
                        </div>
                      </form>
                    </>
                  )}
                </div>
              ) : jobsLoading ? (
                <div className={styles.emptyState}>Loading open roles...</div>
              ) : jobsError ? (
                <div className={styles.emptyState}>{jobsError}</div>
              ) : filteredJobs.length === 0 ? (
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
                        onClick={() => openApplication(job.title, job.id)}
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
                onClick={() => openApplication("General application", "940")}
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

              <div className={styles.modalHeader}>
                <span className={styles.jobCatPill}>{selectedRole.category}</span>
                <h3 id="role-modal-title" className={styles.modalTitle}>
                  {selectedRole.title}
                </h3>
                <p className={styles.jobMeta}>
                  {selectedRole.location} · {selectedRole.type} ·{" "}
                  {selectedRole.experience}
                  {selectedRole.notice ? ` · Notice: ${selectedRole.notice}` : ""}
                </p>
              </div>

              <div className={styles.modalBody}>
                {selectedRole.contentBlocks &&
                selectedRole.contentBlocks.length > 0 ? (
                  selectedRole.contentBlocks.map((block, idx) => {
                    if (block.type === "heading") {
                      return (
                        <h4
                          key={`${idx}-${block.text.slice(0, 16)}`}
                          className={styles.modalSubheading}
                        >
                          {block.text}
                        </h4>
                      );
                    }
                    if (block.type === "subheading") {
                      return (
                        <h5
                          key={`${idx}-${block.text.slice(0, 16)}`}
                          className={styles.modalMinorHeading}
                        >
                          {block.text}
                        </h5>
                      );
                    }
                    if (block.type === "bullet") {
                      return (
                        <div
                          key={`${idx}-${block.text.slice(0, 16)}`}
                          className={styles.modalListItem}
                        >
                          <CheckCircle2
                            size={15}
                            className={styles.modalCheck}
                          />
                          <span>{block.text}</span>
                        </div>
                      );
                    }
                    if (block.type === "subbullet") {
                      return (
                        <div
                          key={`${idx}-${block.text.slice(0, 16)}`}
                          className={styles.modalSubBullet}
                        >
                          <span
                            className={styles.modalSubDot}
                            aria-hidden="true"
                          />
                          <span>{block.text}</span>
                        </div>
                      );
                    }
                    return (
                      <p
                        key={`${idx}-${block.text.slice(0, 16)}`}
                        className={styles.modalSummary}
                      >
                        {block.text}
                      </p>
                    );
                  })
                ) : (
                  <>
                    <p className={styles.modalSummary}>{selectedRole.summary}</p>
                    {selectedRole.responsibilities.length > 0 && (
                      <>
                        <h4 className={styles.modalSubheading}>
                          Key Responsibilities
                        </h4>
                        <ul className={styles.modalList}>
                          {selectedRole.responsibilities.map((r) => (
                            <li key={r} className={styles.modalListItem}>
                              <CheckCircle2
                                size={15}
                                className={styles.modalCheck}
                              />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </>
                )}

                {selectedRole.skills.length > 0 && (
                  <div className={styles.modalSkills}>
                    {selectedRole.skills.map((skill) => (
                      <span key={skill} className={styles.skillChip}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => {
                    const roleName = selectedRole.title;
                    const roleId = selectedRole.id;
                    setSelectedRole(null);
                    openApplication(roleName, roleId);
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
          jobId={applicationJobId}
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
