"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  ChevronDown,
  ClipboardCheck,
  Cloud,
  Code2,
  Compass,
  Database,
  FlaskConical,
  Home,
  Layers,
  Menu,
  Play,
  RefreshCw,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { INDUSTRIES_MEGA_MENU, SERVICES_MEGA_MENU } from "@/data/siteData";
import { ROUTES } from "@/lib/routes";
import styles from "./Navbar.module.scss";

function renderServiceIcon(href?: string) {
  switch (href) {
    case "/services/data-strategy":
      return <Compass size={20} />;
    case "/services/data-foundations":
      return <Database size={20} />;
    case "/services/data-modernization":
      return <RefreshCw size={20} />;
    case "/services/data-operations":
      return <Workflow size={20} />;
    case "/services/decision-intelligence":
      return <BarChart3 size={20} />;
    case "/services/data-science":
      return <FlaskConical size={20} />;
    case "/services/gen-ai":
      return <Sparkles size={20} />;
    case "/services/cloud-platform-services":
      return <Cloud size={20} />;
    case "/services/cloud-security-governance":
      return <ShieldCheck size={20} />;
    case "/services/infrastructure-services":
      return <Server size={20} />;
    case "/services/application-engineering":
      return <Code2 size={20} />;
    case "/services/erp-services":
      return <Layers size={20} />;
    case "/services/technology-staffing":
      return <Users size={20} />;
    case "https://www.fusefy.ai/ai-services/testing-eval/":
      return <ClipboardCheck size={20} />;
    case "https://www.fusefy.ai/ai-services/governance-compliance/":
      return <Scale size={20} />;
    case "https://www.fusefy.ai/ai-services/risk-management/":
      return <ShieldAlert size={20} />;
    default:
      return <BarChart3 size={20} />;
  }
}

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const pathname = usePathname();
  const isAboutRoute = pathname === "/about";
  const isCareersRoute = pathname === "/careers";
  const isServicesRoute = pathname.startsWith("/services");
  const isIndustriesRoute = pathname.startsWith("/industries");
  const [activeHash, setActiveHash] = useState<string>("");
  const isHomeRoute = pathname === ROUTES.HOME;
  const isAboutActive = isAboutRoute || (isHomeRoute && activeHash === "#stats");
  const isInsightsActive = isHomeRoute && activeHash === "#partners";
  const isCareersActive = isCareersRoute || (isHomeRoute && activeHash === "#culture");
  const isHomeActive =
    isHomeRoute && !isAboutActive && !isInsightsActive && !isCareersActive;
  const [openMenu, setOpenMenu] = useState<"services" | "industries" | null>(
    null
  );
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<
    "services" | "industries" | null
  >(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverOpenedRef = useRef(false);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (
        navRef.current &&
        e.target instanceof Node &&
        !navRef.current.contains(e.target)
      ) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleMenuMouseEnter = (menu: "services" | "industries") => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      hoverOpenedRef.current = true;
      setOpenMenu(menu);
    }
  };

  const handleMenuClick = (menu: "services" | "industries") => {
    if (openMenu === menu && hoverOpenedRef.current) {
      hoverOpenedRef.current = false;
      return;
    }
    hoverOpenedRef.current = false;
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const closeMenus = () => {
    hoverOpenedRef.current = false;
    setOpenMenu(null);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  const activeCategory = SERVICES_MEGA_MENU[activeServiceIdx];
  const serviceHasSubPages = activeCategory.items.length > 0;

  return (
    <header className={styles.header}>
      <Link href={ROUTES.HOME} className={styles.brandLink}>
        <img
          src="/media/emergere-logo.png"
          alt="Emergere Technologies — Technology Onwards and Upwards"
          className={styles.brandLogo}
        />
      </Link>

      <nav
        ref={navRef}
        aria-label="Primary Navigation"
        className={styles.desktopNav}
        onMouseLeave={() => {
          hoverOpenedRef.current = false;
          setOpenMenu(null);
        }}
      >
        <Link
          href={ROUTES.HOME}
          aria-label="Home"
          onMouseEnter={closeMenus}
          onClick={() => setActiveHash("")}
          className={`${styles.homeBtn} ${
            isHomeActive ? styles.homeBtnActive : ""
          }`}
        >
          <Home size={16} />
        </Link>

        <Link
          href={ROUTES.COMPANY}
          onMouseEnter={closeMenus}
          onClick={() => setActiveHash("")}
          className={`${styles.navLink} ${
            isAboutActive ? styles.navLinkActive : ""
          }`}
        >
          About Us
        </Link>

        <div
          className={styles.megaWrap}
          onMouseEnter={() => handleMenuMouseEnter("services")}
        >
          <button
            type="button"
            onClick={() => handleMenuClick("services")}
            aria-expanded={openMenu === "services"}
            className={`${styles.dropdownBtn} ${
              openMenu === "services" || isServicesRoute
                ? styles.dropdownBtnActive
                : ""
            }`}
          >
            Services <ChevronDown className={styles.chevron} />
          </button>

          {openMenu === "services" && (
            <div
              className={`${styles.megaPopover} ${
                !serviceHasSubPages ? styles.megaPopoverCompact : ""
              }`}
            >
              <div
                className={`${styles.megaCard} ${
                  !serviceHasSubPages ? styles.megaCardCompact : ""
                }`}
              >
                <div className={styles.megaEyebrow}>ALL SERVICES</div>
                <div
                  className={`${styles.megaGrid} ${
                    !serviceHasSubPages ? styles.megaGridCompact : ""
                  }`}
                >
                  <div
                    className={`${styles.megaRailWrap} ${
                      !serviceHasSubPages ? styles.megaRailWrapCompact : ""
                    }`}
                  >
                    <div className={styles.megaRail}>
                      {SERVICES_MEGA_MENU.map((cat, idx) => {
                        const isActive = idx === activeServiceIdx;
                        const railClass = `${styles.railBtn} ${
                          isActive ? styles.railBtnActive : ""
                        }`;

                        if (cat.href) {
                          return (
                            <Link
                              key={cat.title}
                              href={cat.href}
                              onMouseEnter={() => setActiveServiceIdx(idx)}
                              onClick={() => setOpenMenu(null)}
                              className={railClass}
                            >
                              {isActive && <Play className={styles.railArrow} />}
                              <span>{cat.title}</span>
                            </Link>
                          );
                        }

                        return (
                          <button
                            key={cat.title}
                            type="button"
                            onMouseEnter={() => setActiveServiceIdx(idx)}
                            onClick={() => setActiveServiceIdx(idx)}
                            className={railClass}
                          >
                            {isActive && <Play className={styles.railArrow} />}
                            <span>{cat.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {serviceHasSubPages && (
                    <div className={styles.subGrid}>
                      {activeCategory.items.map((sub) => {
                        const isExternal = Boolean(sub.href?.startsWith("http"));
                        return (
                          <Link
                            key={sub.title}
                            href={sub.href ?? ROUTES.SERVICES}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            onClick={() => setOpenMenu(null)}
                            className={styles.subLink}
                          >
                            <div className={styles.subIcon}>
                              {renderServiceIcon(sub.href)}
                            </div>
                            <span className={styles.subTitle}>{sub.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className={styles.industriesWrap}
          onMouseEnter={() => handleMenuMouseEnter("industries")}
        >
          <button
            type="button"
            onClick={() => handleMenuClick("industries")}
            aria-expanded={openMenu === "industries"}
            className={`${styles.dropdownBtn} ${
              openMenu === "industries" || isIndustriesRoute
                ? styles.dropdownBtnActive
                : ""
            }`}
          >
            Industries <ChevronDown className={styles.chevron} />
          </button>

          {openMenu === "industries" && (
            <div className={`${styles.megaPopover} ${styles.industriesPopover}`}>
              <div className={`${styles.megaCard} ${styles.megaCardCompact}`}>
                <div className={styles.megaEyebrow}>ALL INDUSTRIES</div>
                <div className={`${styles.megaGrid} ${styles.megaGridCompact}`}>
                  <div
                    className={`${styles.megaRailWrap} ${styles.megaRailWrapCompact}`}
                  >
                    <div className={styles.megaRail}>
                      {INDUSTRIES_MEGA_MENU.map((ind, idx) => {
                        const isActive = idx === activeIndustryIdx;
                        const railClass = `${styles.railBtn} ${
                          isActive ? styles.railBtnActive : ""
                        }`;

                        return (
                          <Link
                            key={ind.title}
                            href={ind.href ?? ROUTES.TESTIMONIALS}
                            onMouseEnter={() => setActiveIndustryIdx(idx)}
                            onClick={() => setOpenMenu(null)}
                            className={railClass}
                          >
                            {isActive && <Play className={styles.railArrow} />}
                            <span>{ind.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <Link
          href={ROUTES.PARTNERS}
          onMouseEnter={closeMenus}
          onClick={() => setActiveHash("#partners")}
          className={`${styles.navLink} ${
            isInsightsActive ? styles.navLinkActive : ""
          }`}
        >
          Insights
        </Link>

        <Link
          href={ROUTES.CULTURE}
          onMouseEnter={closeMenus}
          onClick={() => setActiveHash("#culture")}
          className={`${styles.navLink} ${
            isCareersActive ? styles.navLinkActive : ""
          }`}
        >
          Careers
        </Link>

        <Link
          href={ROUTES.CONTACT}
          onMouseEnter={closeMenus}
          className={styles.ctaBtn}
        >
          Get in Touch <ArrowUpRight size={16} />
        </Link>
      </nav>

      <div className={styles.mobileControls}>
        <Link
          href={ROUTES.CONTACT}
          onClick={closeMobile}
          className={styles.mobileCta}
        >
          Get in Touch
        </Link>
        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={styles.mobileToggle}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <div className={styles.mobileList}>
            <Link
              href={ROUTES.COMPANY}
              onClick={closeMobile}
              className={styles.mobileLink}
            >
              About Us
            </Link>

            <button
              type="button"
              onClick={() =>
                setMobileSection(
                  mobileSection === "services" ? null : "services"
                )
              }
              aria-expanded={mobileSection === "services"}
              className={`${styles.mobileAccordionBtn} ${
                mobileSection === "services" || isServicesRoute
                  ? styles.mobileAccordionBtnActive
                  : ""
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`${styles.mobileChevron} ${
                  mobileSection === "services" ? styles.mobileChevronOpen : ""
                }`}
              />
            </button>

            {mobileSection === "services" && (
              <div className={styles.mobileSubmenu}>
                {SERVICES_MEGA_MENU.map((cat) => (
                  <div key={cat.title} className={styles.mobileGroup}>
                    {cat.items.length > 0 ? (
                      <>
                        <div className={styles.mobileGroupTitle}>
                          {cat.title}
                        </div>
                        <div className={styles.mobileGroupLinks}>
                          {cat.items.map((sub) => {
                            const isExternal = Boolean(sub.href?.startsWith("http"));
                            return (
                              <Link
                                key={sub.title}
                                href={sub.href ?? ROUTES.SERVICES}
                                target={isExternal ? "_blank" : undefined}
                                rel={isExternal ? "noopener noreferrer" : undefined}
                                onClick={closeMobile}
                                className={styles.mobileSubLink}
                              >
                                <span className={styles.mobileSubIcon}>
                                  {renderServiceIcon(sub.href)}
                                </span>
                                <span>{sub.title}</span>
                              </Link>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      <Link
                        href={cat.href ?? ROUTES.SERVICES}
                        onClick={closeMobile}
                        className={styles.mobileSubLink}
                      >
                        <span className={styles.mobileSubIcon}>
                          {renderServiceIcon(cat.href)}
                        </span>
                        <span>{cat.title}</span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                setMobileSection(
                  mobileSection === "industries" ? null : "industries"
                )
              }
              aria-expanded={mobileSection === "industries"}
              className={`${styles.mobileAccordionBtn} ${
                mobileSection === "industries"
                  ? styles.mobileAccordionBtnActive
                  : ""
              }`}
            >
              <span>Industries</span>
              <ChevronDown
                className={`${styles.mobileChevron} ${
                  mobileSection === "industries" ? styles.mobileChevronOpen : ""
                }`}
              />
            </button>

            {mobileSection === "industries" && (
              <div className={styles.mobileSubmenu}>
                {INDUSTRIES_MEGA_MENU.map((ind) => (
                  <div key={ind.title} className={styles.mobileGroup}>
                    <div className={styles.mobileGroupTitle}>{ind.title}</div>
                    <div className={styles.mobileGroupLinks}>
                      {ind.items.map((sub) => (
                        <Link
                          key={sub.title}
                          href={ROUTES.TESTIMONIALS}
                          onClick={closeMobile}
                          className={styles.mobileSubLink}
                        >
                          <span className={styles.mobileSubIcon}>
                            <Building2 size={16} />
                          </span>
                          <span>{sub.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <Link
              href={ROUTES.PRESENCE}
              onClick={closeMobile}
              className={styles.mobileLink}
            >
              Presence
            </Link>
            <Link
              href={ROUTES.PARTNERS}
              onClick={closeMobile}
              className={styles.mobileLink}
            >
              Insights
            </Link>
            <Link
              href={ROUTES.CULTURE}
              onClick={closeMobile}
              className={styles.mobileLink}
            >
              Careers
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
