import Link from "next/link";
import {
  PortableText,
  type PortableTextComponents,
  type PortableTextMarkComponentProps,
  type PortableTextTypeComponentProps,
} from "@portabletext/react";
import type {
  InsightBodyBlock,
  InsightBodyEmbed,
  InsightBodyImage,
  InsightBodyTable,
} from "@/types/insight";
import { isInternalHref } from "@/utils/insightUtils";
import styles from "./InsightPortableText.module.scss";

interface LinkMark {
  _type: "link";
  _key: string;
  href?: string;
  blank?: boolean;
}

function BodyImage({ value }: PortableTextTypeComponentProps<InsightBodyImage>) {
  if (!value.url) return null;
  return (
    <figure className={styles.figure}>
      <img
        src={`${value.url}?w=1200&auto=format`}
        alt={value.alt ?? ""}
        width={value.width ?? undefined}
        height={value.height ?? undefined}
        loading="lazy"
        className={styles.image}
      />
      {value.caption && (
        <figcaption className={styles.caption}>{value.caption}</figcaption>
      )}
    </figure>
  );
}

function BodyTable({ value }: PortableTextTypeComponentProps<InsightBodyTable>) {
  const [headerRow, ...bodyRows] = value.rows ?? [];
  if (!headerRow) return null;
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {headerRow.cells.map((cell, idx) => (
              <th key={`${headerRow._key}-${idx}`} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((row) => (
            <tr key={row._key}>
              {row.cells.map((cell, idx) => (
                <td key={`${row._key}-${idx}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BodyEmbed({ value }: PortableTextTypeComponentProps<InsightBodyEmbed>) {
  if (!value.url) return null;
  return (
    <div className={styles.embedWrap}>
      <iframe
        src={value.url}
        title={value.title ?? "Embedded content"}
        loading="lazy"
        allowFullScreen
        className={styles.embed}
      />
    </div>
  );
}

function BodyLink({ value, children }: PortableTextMarkComponentProps<LinkMark>) {
  const href = value?.href ?? "";
  if (!href) return <>{children}</>;
  if (isInternalHref(href)) {
    return (
      <Link href={href} className={styles.link}>
        {children}
      </Link>
    );
  }
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.link}
    >
      {children}
    </Link>
  );
}

const COMPONENTS: PortableTextComponents = {
  types: {
    image: BodyImage,
    table: BodyTable,
    embed: BodyEmbed,
  },
  marks: {
    link: BodyLink,
  },
  block: {
    normal: ({ children }) => <p className={styles.paragraph}>{children}</p>,
    h2: ({ children }) => <h2 className={styles.h2}>{children}</h2>,
    h3: ({ children }) => <h3 className={styles.h3}>{children}</h3>,
    h4: ({ children }) => <h4 className={styles.h4}>{children}</h4>,
    h5: ({ children }) => <h5 className={styles.h5}>{children}</h5>,
    h6: ({ children }) => <h6 className={styles.h5}>{children}</h6>,
    blockquote: ({ children }) => (
      <blockquote className={styles.quote}>{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className={styles.list}>{children}</ul>,
    number: ({ children }) => <ol className={styles.list}>{children}</ol>,
  },
};

interface InsightPortableTextProps {
  value: InsightBodyBlock[];
}

/** Renders an article body stored in Sanity as Portable Text. */
export function InsightPortableText({ value }: InsightPortableTextProps) {
  return (
    <div className={styles.body}>
      <PortableText value={value} components={COMPONENTS} />
    </div>
  );
}
