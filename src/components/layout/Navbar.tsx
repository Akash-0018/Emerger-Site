"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  ClipboardCheck,
  Cloud,
  Code2,
  Compass,
  Database,
  Factory,
  FileText,
  FlaskConical,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  Mail,
  Menu,
  Play,
  Radio,
  RefreshCw,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Workflow,
  X,
} from "lucide-react";
import {
  INDUSTRIES_MEGA_MENU,
  INSIGHTS_MEGA_MENU,
  type MegaMenuCategory,
  SERVICES_MEGA_MENU,
} from "@/data/siteData";
import { ROUTES } from "@/lib/routes";
import styles from "./navbar.module.scss";

function isHrefActive(pathname: string, href?: string): boolean {
  if (!href || href.startsWith("http")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

function findActiveCategoryIdx(
  categories: readonly MegaMenuCategory[],
  pathname: string
): number {
  const idx = categories.findIndex(
    (cat) =>
      isHrefActive(pathname, cat.href) ||
      cat.items.some((item) => isHrefActive(pathname, item.href))
  );
  return idx >= 0 ? idx : 0;
}

function renderIndustryIcon(href?: string) {
  switch (href) {
    case "/industries/supply-chain":
      return <Truck size={16} />;
    case "/industries/retail":
      return <ShoppingBag size={16} />;
    case "/industries/healthcare":
      return <HeartPulse size={16} />;
    case "/industries/banking-financial-services":
      return <Landmark size={16} />;
    case "/industries/telecom-media":
      return <Radio size={16} />;
    case "/industries/manufacturing":
      return <Factory size={16} />;
    default:
      return <Building2 size={16} />;
  }
}

function renderInsightIcon(href?: string) {
  switch (href) {
    case "/insights/case-study":
      return <Briefcase size={16} />;
    case "/insights/blogs":
      return <BookOpen size={16} />;
    case "/insights/white-paper":
      return <FileText size={16} />;
    case "/insights/newsletter":
      return <Mail size={16} />;
    default:
      return <FileText size={16} />;
  }
}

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
  const isInsightsRoute = pathname.startsWith("/insights");
  const [activeHash, setActiveHash] = useState<string>("");
  const isHomeRoute = pathname === ROUTES.HOME;
  const isAboutActive = isAboutRoute || (isHomeRoute && activeHash === "#stats");
  const isInsightsActive =
    isInsightsRoute || (isHomeRoute && activeHash === "#partners");
  const isCareersActive = isCareersRoute || (isHomeRoute && activeHash === "#culture");
  const isHomeActive =
    isHomeRoute && !isAboutActive && !isInsightsActive && !isCareersActive;
  const routeServiceIdx = findActiveCategoryIdx(SERVICES_MEGA_MENU, pathname);
  const routeIndustryIdx = findActiveCategoryIdx(INDUSTRIES_MEGA_MENU, pathname);
  const routeInsightIdx = findActiveCategoryIdx(INSIGHTS_MEGA_MENU, pathname);

  const [openMenu, setOpenMenu] = useState<
    "services" | "industries" | "insights" | null
  >(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(routeServiceIdx);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(routeIndustryIdx);
  const [activeInsightIdx, setActiveInsightIdx] = useState(routeInsightIdx);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<
    "services" | "industries" | "insights" | null
  >(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const inlineNavRef = useRef<HTMLElement>(null);
  const floatingNavRef = useRef<HTMLElement>(null);
  const hoverOpenedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveServiceIdx(routeServiceIdx);
    setActiveIndustryIdx(routeIndustryIdx);
    setActiveInsightIdx(routeInsightIdx);
  }, [routeServiceIdx, routeIndustryIdx, routeInsightIdx]);

  useEffect(() => {
    const syncHash = () => setActiveHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const blurNavFocus = () => {
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      (inlineNavRef.current?.contains(active) ||
        floatingNavRef.current?.contains(active))
    ) {
      active.blur();
    }
  };

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (!(e.target instanceof Node)) return;
      const inInline = inlineNavRef.current?.contains(e.target) ?? false;
      const inFloating = floatingNavRef.current?.contains(e.target) ?? false;
      if (!inInline && !inFloating) {
        blurNavFocus();
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        blurNavFocus();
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

  const syncMenuIndicesToRoute = () => {
    setActiveServiceIdx(routeServiceIdx);
    setActiveIndustryIdx(routeIndustryIdx);
    setActiveInsightIdx(routeInsightIdx);
  };

  const handleMenuMouseEnter = (
    menu: "services" | "industries" | "insights"
  ) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      if (openMenu !== menu) {
        syncMenuIndicesToRoute();
      }
      hoverOpenedRef.current = true;
      setOpenMenu(menu);
    }
  };

  const handleMenuClick = (menu: "services" | "industries" | "insights") => {
    if (openMenu === menu && hoverOpenedRef.current) {
      hoverOpenedRef.current = false;
      return;
    }
    hoverOpenedRef.current = false;
    if (openMenu !== menu) {
      syncMenuIndicesToRoute();
      setOpenMenu(menu);
    } else {
      setOpenMenu(null);
      syncMenuIndicesToRoute();
    }
  };

  const closeMenus = () => {
    blurNavFocus();
    hoverOpenedRef.current = false;
    setOpenMenu(null);
    syncMenuIndicesToRoute();
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSection(null);
  };

  const activeCategory = SERVICES_MEGA_MENU[activeServiceIdx];
  const serviceHasSubPages = activeCategory.items.length > 0;

  const renderDesktopNav = (
    ref: RefObject<HTMLElement | null>,
    className: string,
    isHidden: boolean
  ) => (
    <nav
      ref={ref}
      aria-label="Primary Navigation"
      aria-hidden={isHidden}
      className={className}
      onMouseLeave={closeMenus}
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

          <div
            aria-hidden={openMenu !== "services"}
            className={`${styles.megaPopover} ${
              !serviceHasSubPages ? styles.megaPopoverCompact : ""
            } ${openMenu === "services" ? styles.megaPopoverOpen : ""}`}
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
                            onClick={closeMenus}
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
                      const isSubActive = isHrefActive(pathname, sub.href);
                      return (
                        <Link
                          key={sub.title}
                          href={sub.href ?? ROUTES.SERVICES}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          onClick={closeMenus}
                          className={`${styles.subLink} ${
                            isSubActive ? styles.subLinkActive : ""
                          }`}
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

          <div
            aria-hidden={openMenu !== "industries"}
            className={`${styles.megaPopover} ${styles.industriesPopover} ${
              openMenu === "industries" ? styles.megaPopoverOpen : ""
            }`}
          >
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
                          onClick={closeMenus}
                          className={railClass}
                        >
                          {isActive && <Play className={styles.railArrow} />}
                          <span className={styles.railIcon}>
                            {renderIndustryIcon(ind.href)}
                          </span>
                          <span>{ind.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={styles.industriesWrap}
          onMouseEnter={() => handleMenuMouseEnter("insights")}
        >
          <button
            type="button"
            onClick={() => handleMenuClick("insights")}
            aria-expanded={openMenu === "insights"}
            className={`${styles.dropdownBtn} ${
              openMenu === "insights" || isInsightsActive
                ? styles.dropdownBtnActive
                : ""
            }`}
          >
            Insights <ChevronDown className={styles.chevron} />
          </button>

          <div
            aria-hidden={openMenu !== "insights"}
            className={`${styles.megaPopover} ${styles.industriesPopover} ${
              openMenu === "insights" ? styles.megaPopoverOpen : ""
            }`}
          >
            <div className={`${styles.megaCard} ${styles.megaCardCompact}`}>
              <div className={styles.megaEyebrow}>INSIGHTS</div>
              <div className={`${styles.megaGrid} ${styles.megaGridCompact}`}>
                <div
                  className={`${styles.megaRailWrap} ${styles.megaRailWrapCompact}`}
                >
                  <div className={styles.megaRail}>
                    {INSIGHTS_MEGA_MENU.map((insight, idx) => {
                      const isActive = idx === activeInsightIdx;
                      const railClass = `${styles.railBtn} ${
                        isActive ? styles.railBtnActive : ""
                      }`;

                      return (
                        <Link
                          key={insight.title}
                          href={
                            insight.href ??
                            ROUTES.INSIGHTS_DETAIL("case-study")
                          }
                          onMouseEnter={() => setActiveInsightIdx(idx)}
                          onClick={closeMenus}
                          className={railClass}
                        >
                          {isActive && <Play className={styles.railArrow} />}
                          <span className={styles.railIcon}>
                            {renderInsightIcon(insight.href)}
                          </span>
                          <span>{insight.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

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
  );

  return (
    <>
      <header className={styles.header}>
        <Link href={ROUTES.HOME} className={styles.brandLink}>
          <img
            src="/media/emergere-logo.png"
            alt="Emergere Technologies — Technology Onwards and Upwards"
            className={styles.brandLogo}
          />
        </Link>

        {renderDesktopNav(
          inlineNavRef,
          `${styles.desktopNav} ${isScrolled ? styles.desktopNavHidden : ""}`,
          isScrolled
        )}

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
                                className={`${styles.mobileSubLink} ${
                                  isHrefActive(pathname, sub.href)
                                    ? styles.mobileSubLinkActive
                                    : ""
                                }`}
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
                        className={`${styles.mobileSubLink} ${
                          isHrefActive(pathname, cat.href)
                            ? styles.mobileSubLinkActive
                            : ""
                        }`}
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
                mobileSection === "industries" || isIndustriesRoute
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
                <div className={styles.mobileGroup}>
                  <div className={styles.mobileGroupLinks}>
                    {INDUSTRIES_MEGA_MENU.map((ind) => (
                      <Link
                        key={ind.title}
                        href={ind.href ?? ROUTES.TESTIMONIALS}
                        onClick={closeMobile}
                        className={`${styles.mobileSubLink} ${
                          isHrefActive(pathname, ind.href)
                            ? styles.mobileSubLinkActive
                            : ""
                        }`}
                      >
                        <span className={styles.mobileSubIcon}>
                          {renderIndustryIcon(ind.href)}
                        </span>
                        <span>{ind.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <Link
              href={ROUTES.PRESENCE}
              onClick={closeMobile}
              className={styles.mobileLink}
            >
              Presence
            </Link>
            <button
              type="button"
              onClick={() =>
                setMobileSection(
                  mobileSection === "insights" ? null : "insights"
                )
              }
              className={`${styles.mobileAccordionBtn} ${
                mobileSection === "insights" || isInsightsActive
                  ? styles.mobileAccordionBtnActive
                  : ""
              }`}
            >
              <span>Insights</span>
              <ChevronDown
                className={`${styles.mobileChevron} ${
                  mobileSection === "insights" ? styles.mobileChevronOpen : ""
                }`}
              />
            </button>

            {mobileSection === "insights" && (
              <div className={styles.mobileSubmenu}>
                <div className={styles.mobileGroup}>
                  <div className={styles.mobileGroupLinks}>
                    {INSIGHTS_MEGA_MENU.map((insight) => (
                      <Link
                        key={insight.title}
                        href={
                          insight.href ?? ROUTES.INSIGHTS_DETAIL("case-study")
                        }
                        onClick={closeMobile}
                        className={`${styles.mobileSubLink} ${
                          isHrefActive(pathname, insight.href)
                            ? styles.mobileSubLinkActive
                            : ""
                        }`}
                      >
                        <span className={styles.mobileSubIcon}>
                          {renderInsightIcon(insight.href)}
                        </span>
                        <span>{insight.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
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
    {mounted &&
      createPortal(
        renderDesktopNav(
          floatingNavRef,
          `${styles.desktopNav} ${styles.desktopNavFloating} ${
            isScrolled ? styles.desktopNavFloatingVisible : ""
          }`,
          !isScrolled
        ),
        document.body
      )}
    </>
  );
}
