"use client";

import { useEffect, useRef, useState } from "react";
import { AppLayout } from "@/app/AppLayout";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsBento } from "@/components/home/StatsBento";
import { ServicesBento } from "@/components/home/ServicesBento";
import { PresenceMap } from "@/components/home/PresenceMap";
import { GptwArcGallery } from "@/components/home/GptwArcGallery";
import { PartnerEcosystem } from "@/components/home/PartnerEcosystem";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { BottomCtaBanner } from "@/components/common/BottomCtaBanner";
import { Footer } from "@/components/layout/Footer";
import { ContactModal } from "@/components/common/ContactModal";
import styles from "@/app/home.module.scss";

export function HomeClient() {
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const stickyStackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stackEl = stickyStackRef.current;
    if (!stackEl) return;

    const updateStickyTop = () => {
      const offset = Math.min(0, window.innerHeight - stackEl.offsetHeight);
      stackEl.style.setProperty("--hero-sticky-top", `${offset}px`);
    };

    updateStickyTop();
    const ro = new ResizeObserver(updateStickyTop);
    ro.observe(stackEl);
    window.addEventListener("resize", updateStickyTop);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateStickyTop);
    };
  }, []);

  return (
    <AppLayout>
      <div className={styles.homeRoot}>
        <div ref={stickyStackRef} className={styles.stickyHeroStack}>
          <HeroSection onOpenContact={() => setContactOpen(true)} />
          <StatsBento />
        </div>
        <div className={styles.stickySpacer} aria-hidden="true" />
        <div className={styles.scrollingSheet}>
          <ServicesBento onOpenContact={() => setContactOpen(true)} />
          <PresenceMap onOpenContact={() => setContactOpen(true)} />
          <GptwArcGallery />
          <PartnerEcosystem />
          <TestimonialsSection />
          <BottomCtaBanner onOpenContact={() => setContactOpen(true)} />
          <Footer onOpenContact={() => setContactOpen(true)} />
        </div>
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </AppLayout>
  );
}
