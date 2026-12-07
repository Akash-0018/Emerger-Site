"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  Building2,
  ChevronDown,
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
  Server,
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
    default:
      return <BarChart3 size={20} />;
  }
}

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const pathname = usePathname();
  const isServicesRoute = pathname.startsWith("/services");
  const [openMenu, setOpenMenu] = useState<"services" | "industries" | null>(
    null
  );
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCategory = SERVICES_MEGA_MENU[activeServiceIdx];
  const activeIndustry = INDUSTRIES_MEGA_MENU[activeIndustryIdx];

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
        aria-label="Primary Navigation"
        className={styles.desktopNav}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <Link href={ROUTES.HOME} aria-label="Home" className={styles.homeBtn}>
          <Home size={16} />
        </Link>

        <Link href={ROUTES.COMPANY} className={styles.navLink}>
          About Us
        </Link>

        <div
          className={styles.megaWrap}
          onMouseEnter={() => setOpenMenu("services")}
        >
          <button
            type="button"
            onClick={() =>
              setOpenMenu(openMenu === "services" ? null : "services")
            }
            className={`${styles.dropdownBtn} ${
              openMenu === "services" || isServicesRoute
                ? styles.dropdownBtnActive
                : ""
            }`}
          >
            Services <ChevronDown className={styles.chevron} />
          </button>

          {openMenu === "services" && (
            <div className={styles.megaPopover}>
              <div className={styles.megaCard}>
                <div className={styles.megaEyebrow}>ALL SERVICES</div>
                <div className={styles.megaGrid}>
                  <div className={styles.megaRailWrap}>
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

                  {activeCategory.items.length > 0 ? (
                    <div className={styles.subGrid}>
                      {activeCategory.items.map((sub) => (
                        <Link
                          key={sub.title}
                          href={sub.href ?? ROUTES.SERVICES}
                          onClick={() => setOpenMenu(null)}
                          className={styles.subLink}
                        >
                          <div className={styles.subIcon}>
                            {renderServiceIcon(sub.href)}
                          </div>
                          <span className={styles.subTitle}>{sub.title}</span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      href={activeCategory.href ?? ROUTES.SERVICES}
                      onClick={() => setOpenMenu(null)}
                      className={styles.standaloneCard}
                    >
                      <div className={styles.standaloneTop}>
                        <div className={styles.subIcon}>
                          {renderServiceIcon(activeCategory.href)}
                        </div>
                        <span className={styles.standaloneTitle}>
                          {activeCategory.title}
                        </span>
                      </div>
                      {activeCategory.description && (
                        <p className={styles.standaloneDesc}>
                          {activeCategory.description}
                        </p>
                      )}
                      <span className={styles.standaloneCta}>
                        Explore Service <ArrowUpRight size={15} />
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className={styles.megaWrap}
          onMouseEnter={() => setOpenMenu("industries")}
        >
          <button
            type="button"
            onClick={() =>
              setOpenMenu(openMenu === "industries" ? null : "industries")
            }
            className={`${styles.dropdownBtn} ${
              openMenu === "industries" ? styles.dropdownBtnActive : ""
            }`}
          >
            Industries <ChevronDown className={styles.chevron} />
          </button>

          {openMenu === "industries" && (
            <div className={styles.megaPopover}>
              <div className={styles.megaCard}>
                <div className={styles.megaEyebrow}>ALL INDUSTRIES</div>
                <div className={styles.megaGrid}>
                  <div className={styles.megaRailWrap}>
                    <div className={styles.megaRail}>
                      {INDUSTRIES_MEGA_MENU.map((ind, idx) => {
                        const isActive = idx === activeIndustryIdx;
                        return (
                          <button
                            key={ind.title}
                            type="button"
                            onMouseEnter={() => setActiveIndustryIdx(idx)}
                            onClick={() => setActiveIndustryIdx(idx)}
                            className={`${styles.railBtn} ${
                              isActive ? styles.railBtnActive : ""
                            }`}
                          >
                            {isActive && <Play className={styles.railArrow} />}
                            <span>{ind.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.subGrid}>
                    {activeIndustry.items.map((sub) => (
                      <Link
                        key={sub.title}
                        href={ROUTES.TESTIMONIALS}
                        onClick={() => setOpenMenu(null)}
                        className={styles.subLink}
                      >
                        <div className={styles.subIcon}>
                          <Building2 size={20} />
                        </div>
                        <span className={styles.subTitle}>{sub.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <Link href={ROUTES.PARTNERS} className={styles.navLink}>
          Perspectives
        </Link>

        <Link href={ROUTES.CULTURE} className={styles.navLink}>
          Careers
        </Link>

        <button type="button" onClick={onOpenContact} className={styles.ctaBtn}>
          Get in Touch <ArrowUpRight size={16} />
        </button>
      </nav>

      <div className={styles.mobileControls}>
        <button
          type="button"
          onClick={onOpenContact}
          className={styles.mobileCta}
        >
          Get in Touch
        </button>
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
            {[
              { label: "Company", href: ROUTES.COMPANY },
              { label: "Services", href: ROUTES.SERVICES },
              { label: "Presence", href: ROUTES.PRESENCE },
              { label: "Perspectives", href: ROUTES.PARTNERS },
              { label: "Careers", href: ROUTES.CULTURE },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={styles.mobileLink}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
