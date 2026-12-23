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
  caption?: string;
  width: number | null;
  height: number | null;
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
  | InsightBodyEmbed;

/** A full article (/insights/<section>/<slug>) */
export interface InsightArticle extends InsightSummary {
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
