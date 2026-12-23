"use client";

import { useReveal } from "@/hooks/useReveal";
import styles from "./ClientLogosStrip.module.scss";

interface ClientLogo {
  name: string;
  src: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { name: "USLBM", src: "/media/client-uslbm.svg" },
  { name: "Platinum Equity", src: "/media/client-platinum-equity.svg" },
  { name: "Kidde", src: "/media/client-kidde.svg" },
  { name: "CRC", src: "/media/client-crc.svg" },
  { name: "Slumberland Furniture", src: "/media/client-slumberland.svg" },
];

function LogoGroup({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className={styles.group} aria-hidden={ariaHidden}>
      {CLIENT_LOGOS.map((client) => (
        <div key={client.name} className={styles.logoItem}>
          <img
            src={client.src}
            alt={ariaHidden ? "" : client.name}
            className={styles.logoImg}
          />
        </div>
      ))}
    </div>
  );
}

export function ClientLogosStrip() {
  const { ref, visible } = useReveal<HTMLElement>(0.1, false);

  return (
    <section
      ref={ref}
      aria-label="Trusted clients"
      className={styles.section}
    >
      <div
        className={`${styles.viewport} ${
          visible ? styles.visible : styles.hidden
        }`}
      >
        <img
          src="/media/client-strip-fade.svg"
          alt=""
          aria-hidden="true"
          className={`${styles.edgeFade} ${styles.edgeFadeLeft}`}
        />
        <img
          src="/media/client-strip-fade.svg"
          alt=""
          aria-hidden="true"
          className={`${styles.edgeFade} ${styles.edgeFadeRight}`}
        />
        <div className={styles.track}>
          <LogoGroup />
          <LogoGroup ariaHidden />
          <LogoGroup ariaHidden />
          <LogoGroup ariaHidden />
        </div>
      </div>
    </section>
  );
}
