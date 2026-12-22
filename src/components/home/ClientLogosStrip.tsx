"use client";

import { useReveal } from "@/hooks/useReveal";
import styles from "./ClientLogosStrip.module.scss";

interface ClientLogoPlaceholder {
  name: string;
  tagline?: string;
  variant: "spinsci" | "harrington" | "kidde" | "bluecrest" | "servicelogic";
}

const CLIENT_LOGOS: ClientLogoPlaceholder[] = [
  { name: "SpinSci", variant: "spinsci" },
  {
    name: "HARRINGTON",
    tagline: "Process Solutions since 1959",
    variant: "harrington",
  },
  { name: "KIDDE", variant: "kidde" },
  { name: "BLUECREST", variant: "bluecrest" },
  { name: "ServiceLogic", variant: "servicelogic" },
];

function LogoGroup({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className={styles.group} aria-hidden={ariaHidden}>
      {CLIENT_LOGOS.map((client) => (
        <div
          key={client.name}
          className={`${styles.logoItem} ${styles[client.variant]}`}
        >
          {client.variant === "kidde" && (
            <span className={styles.kiddeMark} aria-hidden="true">
              K
            </span>
          )}
          {client.variant === "bluecrest" && (
            <span className={styles.crestMark} aria-hidden="true" />
          )}
          <div className={styles.textWrap}>
            <span className={styles.logoText}>{client.name}</span>
            {client.tagline && (
              <span className={styles.logoTagline}>{client.tagline}</span>
            )}
          </div>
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
