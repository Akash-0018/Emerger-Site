"use client";

import { useState } from "react";
import { AppLayout } from "@/app/AppLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsBento } from "@/components/sections/StatsBento";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { PresenceMap } from "@/components/sections/PresenceMap";
import { GptwArcGallery } from "@/components/sections/GptwArcGallery";
import { PartnerEcosystem } from "@/components/sections/PartnerEcosystem";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BottomCtaBanner } from "@/components/sections/BottomCtaBanner";
import { Footer } from "@/components/layout/Footer";
import { ContactModal } from "@/components/ui/ContactModal";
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
