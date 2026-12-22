import "server-only";
import type {
  InsightArticle,
  InsightArticleParams,
  InsightAuthor,
  InsightBodyBlock,
  InsightContentType,
  InsightImage,
  InsightSlug,
  InsightSummary,
} from "@/types/insight";
import { estimateReadTimeMinutes } from "@/utils/insightUtils";
import { getSanityClient } from "./sanityClient";

/* ── GROQ ──────────────────────────────────────────────────────────────── */

const CATEGORY_SLUG = `select(
  contentType == "caseStudy" => "case-study",
  contentType == "whitePaper" => "white-paper",
  contentType == "newsletter" => "newsletter",
  "blogs"
)`;

const SUMMARY_PROJECTION = `
  "id": _id,
  "slug": slug.current,
  "categorySlug": ${CATEGORY_SLUG},
  title,
  publishedAt,
  tag,
  excerpt,
  "seoDescription": seo.metaDescription,
  "wordCount": length(string::split(pt::text(body), " ")),
  "image": mainImage{
    alt,
    "url": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  "author": author->{
    name,
    role,
    linkedin,
    "imageUrl": image.asset->url
  }
`;

const LIST_QUERY = `*[_type == "post" && contentType == $contentType && defined(slug.current)]
  | order(publishedAt desc) { ${SUMMARY_PROJECTION} }`;

const ARTICLE_QUERY = `*[_type == "post" && contentType == $contentType && slug.current == $slug][0]{
  ${SUMMARY_PROJECTION},
  updatedAt,
  highlights,
  "pdfUrl": pdfFile.asset->url,
  flipbookUrl,
  "seoTitle": seo.metaTitle,
  body[]{
    ...,
    _type == "image" => {
      _type, _key, alt, caption,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
}`;

const PARAMS_QUERY = `*[_type == "post" && defined(slug.current) && defined(contentType)]{
  "slug": ${CATEGORY_SLUG},
  "article": slug.current
}`;

/* ── Raw shapes returned by the queries above ─────────────────────────── */

interface RawImage {
  alt?: string | null;
  url?: string | null;
  width?: number | null;
  height?: number | null;
}

interface RawAuthor {
  name?: string | null;
  role?: string | null;
  linkedin?: string | null;
  imageUrl?: string | null;
}

interface RawSummary {
  id: string;
  slug: string;
  categorySlug: InsightSlug;
  title?: string | null;
  publishedAt?: string | null;
  tag?: string | null;
  excerpt?: string | null;
  seoDescription?: string | null;
  wordCount?: number | null;
  image?: RawImage | null;
  author?: RawAuthor | null;
}

interface RawArticle extends RawSummary {
  updatedAt?: string | null;
  highlights?: string[] | null;
  pdfUrl?: string | null;
  flipbookUrl?: string | null;
  seoTitle?: string | null;
  body?: InsightBodyBlock[] | null;
}

/* ── Mapping ──────────────────────────────────────────────────────────── */

function toImage(raw: RawImage | null | undefined, fallbackAlt: string): InsightImage | null {
  if (!raw?.url) return null;
  return {
    url: raw.url,
    alt: raw.alt?.trim() || fallbackAlt,
    width: raw.width ?? null,
    height: raw.height ?? null,
  };
}

function toAuthor(raw: RawAuthor | null | undefined): InsightAuthor | null {
  if (!raw?.name) return null;
  return {
    name: raw.name,
    role: raw.role ?? null,
    linkedin: raw.linkedin ?? null,
    imageUrl: raw.imageUrl ?? null,
  };
}

function toSummary(raw: RawSummary): InsightSummary {
  const title = raw.title ?? "Untitled";
  return {
    id: raw.id,
    slug: raw.slug,
    categorySlug: raw.categorySlug,
    title,
    publishedAt: raw.publishedAt ?? "",
    readTimeMinutes: estimateReadTimeMinutes(raw.wordCount ?? 0),
    tag: raw.tag ?? null,
    summary: raw.excerpt ?? raw.seoDescription ?? "",
    image: toImage(raw.image, title),
    author: toAuthor(raw.author),
  };
}

/* ── Public API ───────────────────────────────────────────────────────── */

/** All published articles in one section, newest first. Empty when Sanity is not configured. */
export async function getInsightsByContentType(
  contentType: InsightContentType
): Promise<InsightSummary[]> {
  const client = getSanityClient();
  if (!client) {
    console.warn("[insights] Sanity is not configured (SANITY_PROJECT_ID / SANITY_DATASET) — showing no articles.");
    return [];
  }
  const rows = await client.fetch<RawSummary[]>(LIST_QUERY, { contentType });
  return Array.isArray(rows) ? rows.map(toSummary) : [];
}

/** One full article, or null if it does not exist in that section. */
export async function getInsightArticle(
  contentType: InsightContentType,
  slug: string
): Promise<InsightArticle | null> {
  const client = getSanityClient();
  if (!client) return null;
  const raw = await client.fetch<RawArticle | null>(ARTICLE_QUERY, { contentType, slug });
  if (!raw) return null;
  return {
    ...toSummary(raw),
    updatedAt: raw.updatedAt ?? null,
    highlights: Array.isArray(raw.highlights) ? raw.highlights.filter(Boolean) : [],
    body: Array.isArray(raw.body) ? raw.body : [],
    pdfUrl: raw.pdfUrl ?? null,
    flipbookUrl: raw.flipbookUrl ?? null,
    seoTitle: raw.seoTitle ?? null,
    seoDescription: raw.seoDescription ?? null,
  };
}

/** Every [section, article] pair, for static generation. */
export async function getAllInsightArticleParams(): Promise<InsightArticleParams[]> {
  const client = getSanityClient();
  if (!client) return [];
  const rows = await client.fetch<InsightArticleParams[]>(PARAMS_QUERY);
  return Array.isArray(rows) ? rows : [];
}
