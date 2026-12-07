"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  ChevronDown,
  Home,
  LineChart,
  Menu,
  Play,
  X,
} from "lucide-react";
import { INDUSTRIES_MEGA_MENU, SERVICES_MEGA_MENU } from "@/data/siteData";
import { ROUTES } from "@/lib/routes";
import styles from "./Navbar.module.scss";

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const pathname = usePathname();
  const isServicesRoute = pathname.startsWith("/services");
  const [openMenu, setOpenMenu] = useState<"services" | "industries" | null>(
    null
  );
  const [activeServiceIdx, setActiveServiceIdx] = useState(1);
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
          Company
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
                        return (
                          <button
                            key={cat.title}
                            type="button"
                            onMouseEnter={() => setActiveServiceIdx(idx)}
                            onClick={() => setActiveServiceIdx(idx)}
                            className={`${styles.railBtn} ${
                              isActive ? styles.railBtnActive : ""
                            }`}
                          >
                            {isActive && <Play className={styles.railArrow} />}
                            <span>{cat.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.subGrid}>
                    {activeCategory.items.map((sub) => (
                      <Link
                        key={sub.title}
                        href={sub.href ?? ROUTES.SERVICES}
                        onClick={() => setOpenMenu(null)}
                        className={styles.subLink}
                      >
                        <div className={styles.subIcon}>
                          <LineChart size={20} />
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
