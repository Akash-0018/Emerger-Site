import type { PortableTextBlock } from "@portabletext/react";

/** URL segment of an Insights section: /insights/<InsightSlug> */
export type InsightSlug = "case-study" | "blogs" | "white-paper" | "newsletter";

/** Value of `post.contentType` in Sanity */
export type InsightContentType =
  | "caseStudy"
  | "blog"
  | "whitePaper"
  | "newsletter";

export interface InsightCategoryData {
  slug: InsightSlug;
  contentType: InsightContentType;
  badge: string;
  description: string;
}

export interface InsightImage {
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
}

export interface InsightAuthor {
  name: string;
  role: string | null;
  linkedin: string | null;
  imageUrl: string | null;
}

/** One row in a section listing (/insights/<section>) */
export interface InsightSummary {
  id: string;
  slug: string;
  categorySlug: InsightSlug;
  title: string;
  publishedAt: string;
  readTimeMinutes: number;
  tag: string | null;
  summary: string;
  image: InsightImage | null;
  author: InsightAuthor | null;
}

/** Portable Text custom blocks produced by the WordPress migration */
export interface InsightBodyImage {
  _type: "image";
  _key: string;
  url: string | null;
  alt?: string;
  /** Optional bold first caption line (e.g. a person's name) */
  captionTitle?: string | null;
  caption?: string;
  /** Optional max width in px (icons, avatars); empty = full width */
  displayWidth?: number | null;
  width: number | null;
  height: number | null;
}

/** One column of a "columns" row; its content is itself a body */
export interface InsightBodyColumn {
  _type: "column";
  _key: string;
  align?: "left" | "center" | null;
  variant?: "plain" | "card" | null;
  content: InsightBodyBlock[];
}

/** Row of 1–4 columns (used by the migrated newsletters) */
export interface InsightBodyColumns {
  _type: "columns";
  _key: string;
  /** "media" = one white card: small icon (column 1) beside text (column 2) */
  layout?: "grid" | "media" | null;
  columns: InsightBodyColumn[];
}

export interface InsightBodyTableRow {
  _key: string;
  cells: string[];
}

export interface InsightBodyTable {
  _type: "table";
  _key: string;
  rows: InsightBodyTableRow[];
}

export interface InsightBodyEmbed {
  _type: "embed";
  _key: string;
  url: string;
  provider?: string;
  title?: string;
}

export type InsightBodyBlock =
  | PortableTextBlock
  | InsightBodyImage
  | InsightBodyTable
  | InsightBodyEmbed
  | InsightBodyColumns;

/** A full article (/insights/<section>/<slug>) */
export interface InsightArticle extends InsightSummary {
  /** Banner with text on it, article page only; listings use `image` */
  heroImage: InsightImage | null;
  updatedAt: string | null;
  highlights: string[];
  body: InsightBodyBlock[];
  pdfUrl: string | null;
  flipbookUrl: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface InsightArticleParams {
  slug: InsightSlug;
  article: string;
}

/** Card rendered in a Service page Proof section (populated from Sanity `services` checkboxes). */
export interface ProofCardItem {
  id: string;
  categorySlug: InsightSlug;
  typeLabel: string;
  headerLabel: string;
  title: string;
  tag: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  partnerLogo?: string;
  partnerName?: string;
  ctaLabel: string;
  href: string;
}
