"use client";

import { useState } from "react";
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
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <AppLayout>
      <div className={styles.homeRoot}>
        <HeroSection onOpenContact={() => setContactOpen(true)} />
        <StatsBento />
        <ServicesBento onOpenContact={() => setContactOpen(true)} />
        <PresenceMap onOpenContact={() => setContactOpen(true)} />
        <GptwArcGallery />
        <PartnerEcosystem />
        <TestimonialsSection />
        <BottomCtaBanner onOpenContact={() => setContactOpen(true)} />
        <Footer onOpenContact={() => setContactOpen(true)} />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </AppLayout>
  );
}
