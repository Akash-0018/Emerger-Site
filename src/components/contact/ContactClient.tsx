"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { ContactGlobe } from "@/components/contact/ContactGlobe";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  CONTACT_HERO,
  DIRECT_CONTACT,
  INDIA_OFFICES,
  PRIMARY_OFFICES,
} from "@/data/contactData";
import { useReveal } from "@/hooks/useReveal";
import { API_ROUTES } from "@/lib/routes";
import { apiClient } from "@/services/apiClient";
import styles from "./ContactClient.module.scss";

export function ContactClient() {
  const [modalOpen, setModalOpen] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sent" | "error">(
    "idle"
  );
  const [formError, setFormError] = useState("");

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const { ref: heroRef, visible: heroVisible } = useReveal<HTMLElement>(0.05);
  const { ref: mainRef, visible: mainVisible } = useReveal<HTMLElement>(0.06);
  const { ref: locRef, visible: locVisible } = useReveal<HTMLElement>(0.08);
  const { ref: newsletterRef, visible: newsletterVisible } =
    useReveal<HTMLDivElement>(0.1);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      setFormError("Please enter your full name and email address.");
      setFormStatus("error");
      return;
    }

    setSubmitting(true);
    setFormError("");
    try {
      await apiClient.post(API_ROUTES.CONTACT, {
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
      });
      setFormStatus("sent");
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setFormStatus("error");
      setFormError(
        err instanceof Error ? err.message : "Failed to send message."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <AppLayout>
      <div id="top" className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={() => setModalOpen(true)} />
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
                  {CONTACT_HERO.badge}
                </span>

                <h1 className={styles.heroHeading}>
                  {CONTACT_HERO.titlePrefix}{" "}
                  <span className={styles.headingBlue}>
                    {CONTACT_HERO.titleHighlight}
                  </span>
                </h1>

                <p className={styles.heroDesc}>{CONTACT_HERO.description}</p>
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
                </div>

                <span className={`${styles.orbitNode} ${styles.nodeTop}`}>
                  <span className={styles.orbitNodeInner}>
                    <Mail size={18} />
                  </span>
                </span>
                <span className={`${styles.orbitNode} ${styles.nodeBotLeft}`}>
                  <span className={styles.orbitNodeInner}>
                    <MessageSquare size={18} />
                  </span>
                </span>
                <span className={`${styles.orbitNode} ${styles.nodeRight}`}>
                  <span className={styles.orbitNodeInner}>
                    <Phone size={18} />
                  </span>
                </span>

                <div className={styles.centerHalo}>
                  <div className={styles.centerCircle}>
                    <Phone size={22} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form + Reach Us Directly */}
        <section ref={mainRef} className={styles.mainSection}>
          <div className={styles.containerWide}>
            <div className={styles.mainGrid}>
              <div
                className={`${styles.formCard} ${
                  mainVisible ? styles.revealVisible : styles.revealHidden
                }`}
              >
                <div className={styles.formHeader}>
                  <span className={styles.formIconBox} aria-hidden="true">
                    <MessageSquare size={18} />
                  </span>
                  <div>
                    <h2 className={styles.formHeading}>We’d love to help!</h2>
                    <p className={styles.formSub}>Let us know how</p>
                  </div>
                </div>

                <form onSubmit={handleContactSubmit} className={styles.form}>
                  <div className={styles.formRowTwo}>
                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>Full name</span>
                      <div className={styles.inputWrap}>
                        <User size={15} className={styles.inputIcon} />
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your name"
                          className={styles.input}
                        />
                      </div>
                    </label>

                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>Email</span>
                      <div className={styles.inputWrap}>
                        <Mail size={15} className={styles.inputIcon} />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className={styles.input}
                        />
                      </div>
                    </label>
                  </div>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Phone number</span>
                    <div className={styles.inputWrap}>
                      <Phone size={15} className={styles.inputIcon} />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 000 000 0000"
                        className={styles.input}
                      />
                    </div>
                  </label>

                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>How can we help you?</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us a little about your needs..."
                      className={styles.textarea}
                    />
                  </label>

                  {formStatus === "error" && (
                    <p className={styles.errorText}>{formError}</p>
                  )}
                  {formStatus === "sent" && (
                    <p className={styles.successText}>
                      <CheckCircle2 size={15} />
                      Thank you! Our team will reach out shortly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={styles.submitBtn}
                  >
                    {submitting ? "Sending..." : "Submit"}
                    <ArrowUpRight size={15} />
                  </button>
                </form>
              </div>

              {/* Reach Us Directly */}
              <aside
                className={`${styles.directCard} ${
                  mainVisible ? styles.revealVisible : styles.revealHidden
                } ${styles.delay1}`}
              >
                <div className={styles.directBody}>
                  <h2 className={styles.directHeading}>
                    {DIRECT_CONTACT.heading}
                  </h2>

                  <div className={styles.directList}>
                    <a
                      href={`mailto:${DIRECT_CONTACT.email}`}
                      className={styles.directItem}
                    >
                      <span className={styles.directIcon}>
                        <Mail size={16} />
                      </span>
                      <div>
                        <span className={styles.directLabel}>Email</span>
                        <span className={styles.directValue}>
                          {DIRECT_CONTACT.email}
                        </span>
                      </div>
                    </a>

                    <a
                      href={`tel:${DIRECT_CONTACT.phone.replace(/\s+/g, "")}`}
                      className={styles.directItem}
                    >
                      <span className={styles.directIcon}>
                        <Phone size={16} />
                      </span>
                      <div>
                        <span className={styles.directLabel}>Phone</span>
                        <span className={styles.directValue}>
                          {DIRECT_CONTACT.phone}
                        </span>
                      </div>
                    </a>

                    <Link
                      href={DIRECT_CONTACT.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.directItem}
                    >
                      <span className={styles.directIcon}>
                        <span className={styles.inGlyph}>in</span>
                      </span>
                      <div>
                        <span className={styles.directLabel}>LinkedIn</span>
                        <span className={styles.directValue}>
                          {DIRECT_CONTACT.linkedinLabel}
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>

                {/* Dotted Globe Graphic */}
                <div className={styles.globeWrap} aria-hidden="true">
                  <ContactGlobe className={styles.globeSvg} />
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section ref={locRef} className={styles.locSection}>
          <div className={styles.containerWide}>
            <div
              className={`${styles.locHeader} ${
                locVisible ? styles.revealVisible : styles.revealHidden
              }`}
            >
              <h2 className={styles.locHeading}>
                <span className={styles.headingWithBar}>
                  <span className={styles.headingTopBar} aria-hidden="true" />
                  Our Office
                </span>{" "}
                <span className={styles.headingBlue}>Locations</span>
              </h2>
            </div>

            <div className={styles.primaryOfficesGrid}>
              {PRIMARY_OFFICES.map((office, idx) => (
                <article
                  key={office.title}
                  className={`${styles.officeCard} ${
                    locVisible ? styles.revealVisible : styles.revealHidden
                  } ${idx === 0 ? styles.delay0 : styles.delay1}`}
                >
                  <div className={styles.officeTop}>
                    <span className={styles.officeCodeCircle}>
                      {office.code}
                    </span>
                    <div>
                      <h3 className={styles.officeTitle}>{office.title}</h3>
                      <p className={styles.officeAddr}>{office.address}</p>
                    </div>
                  </div>
                  <Link
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      office.query
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directionsPill}
                  >
                    <MapPin size={13} />
                    Get directions
                  </Link>
                </article>
              ))}
            </div>

            {/* India Dark-Blue Container */}
            <div
              className={`${styles.indiaCard} ${
                locVisible ? styles.revealVisible : styles.revealHidden
              } ${styles.delay2}`}
            >
              <div className={styles.indiaHeader}>
                <span className={styles.indiaBadge}>IN</span>
                <h3 className={styles.indiaTitle}>India</h3>
              </div>

              <div className={styles.indiaGrid}>
                {INDIA_OFFICES.map((loc, idx) => (
                  <div
                    key={`${loc.city}-${loc.sub}`}
                    className={`${styles.indiaSubCard} ${
                      locVisible ? styles.revealVisible : styles.revealHidden
                    } ${styles[`delay${Math.min(idx, 2)}`] ?? ""}`}
                  >
                    <div className={styles.indiaSubHead}>
                      <span className={styles.indiaPinCircle}>
                        <MapPin size={14} />
                      </span>
                      <div>
                        <h4 className={styles.indiaCity}>{loc.city}</h4>
                        <span className={styles.indiaSubLabel}>{loc.sub}</span>
                      </div>
                    </div>
                    <p className={styles.indiaAddr}>{loc.address}</p>
                    <Link
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        loc.query
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.mapBtn}
                    >
                      View on map
                      <ArrowUpRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Bar */}
            <div
              ref={newsletterRef}
              className={`${styles.newsletterBar} ${
                newsletterVisible ? styles.revealVisible : styles.revealHidden
              }`}
            >
              <div className={styles.newsletterLeft}>
                <span className={styles.newsletterIconBox} aria-hidden="true">
                  <Send size={18} />
                </span>
                <div>
                  <h3 className={styles.newsletterTitle}>
                    Subscribe to Emergere
                  </h3>
                  <p className={styles.newsletterSub}>
                    for exclusive content &amp; news!
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                <div className={styles.newsletterInputWrap}>
                  <Mail size={15} className={styles.newsletterInputIcon} />
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address here"
                    aria-label="Newsletter email address"
                    className={styles.newsletterInput}
                  />
                </div>
                <button type="submit" className={styles.subscribeBtn}>
                  {subscribed ? "Subscribed ✓" : "Subscribe"}
                </button>
              </form>
            </div>
          </div>
        </section>

        <Footer onOpenContact={() => setModalOpen(true)} />
        <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </AppLayout>
  );
}
