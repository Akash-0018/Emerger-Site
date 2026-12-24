import Link from "next/link";
import {
  PortableText,
  type PortableTextComponents,
  type PortableTextMarkComponentProps,
  type PortableTextTypeComponentProps,
} from "@portabletext/react";
import type {
  InsightBodyBlock,
  InsightBodyColumns,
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
  const small = typeof value.displayWidth === "number" && value.displayWidth > 0;
  const width = small ? value.displayWidth ?? undefined : value.width ?? undefined;
  const height =
    small && value.width && value.height && value.displayWidth
      ? Math.round((value.height * value.displayWidth) / value.width)
      : value.height ?? undefined;
  const requestWidth = small && value.displayWidth ? value.displayWidth * 2 : 1200;
  return (
    <figure className={small ? styles.figureSmall : styles.figure}>
      <img
        src={`${value.url}?w=${requestWidth}&auto=format`}
        alt={value.alt ?? ""}
        width={width}
        height={height}
        loading="lazy"
        className={small ? styles.imageSmall : styles.image}
      />
      {(value.captionTitle || value.caption) && (
        <figcaption className={styles.caption}>
          {value.captionTitle && (
            <strong className={styles.captionTitle}>{value.captionTitle}</strong>
          )}
          {value.caption}
        </figcaption>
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

const COLUMN_COUNT_CLASS: Record<number, string> = {
  1: styles.cols1,
  2: styles.cols2,
  3: styles.cols3,
  4: styles.cols4,
};

function BodyColumns({ value }: PortableTextTypeComponentProps<InsightBodyColumns>) {
  const columns = (value.columns ?? []).filter((col) => col.content?.length);
  if (!columns.length) return null;
  if (value.layout === "media") {
    const [media, ...text] = columns;
    return (
      <div className={styles.mediaCard}>
        <div className={styles.mediaCardIcon}>
          <PortableText value={media.content} components={COMPONENTS} />
        </div>
        <div className={styles.mediaCardText}>
          {text.map((col) => (
            <PortableText key={col._key} value={col.content} components={COMPONENTS} />
          ))}
        </div>
      </div>
    );
  }
  const countClass = COLUMN_COUNT_CLASS[Math.min(columns.length, 4)];
  // A row of photos (e.g. new hires with name + role captions) lines up at the top, so the photos
  // stay level even when one caption wraps to more lines.
  const imagesOnly = columns.every((col) => col.content.every((b) => b._type === "image"));
  return (
    <div className={`${styles.columns} ${countClass} ${imagesOnly ? styles.columnsTop : ""}`}>
      {columns.map((col) => {
        const classes = [
          styles.column,
          col.align === "center" ? styles.columnCenter : "",
          col.variant === "card" ? styles.columnCard : "",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          <div key={col._key} className={classes}>
            <PortableText value={col.content} components={COMPONENTS} />
          </div>
        );
      })}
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
    columns: BodyColumns,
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
