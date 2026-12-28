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
import { ROUTES } from "@/lib/routes";
import type { ProofCardItem } from "@/types/insight";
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
  "wordCount": coalesce(length(string::split(pt::text(body), " ")), 0)
    + coalesce(length(string::split(pt::text(body[_type == "columns"].columns[].content[]), " ")), 0)
    + coalesce(length(string::split(pt::text(body[_type == "columns"].columns[].content[_type == "columns"].columns[].content[]), " ")), 0),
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

/** Max nesting of "columns" rows inside columns that the article query resolves. */
const MAX_COLUMN_DEPTH = 3;

/** Body projection: resolves image assets, also inside (nested) "columns" rows. */
function bodyProjection(depth: number): string {
  const columns =
    depth > 0
      ? `,
    _type == "columns" => {
      _type, _key, layout,
      columns[]{ _type, _key, align, variant, "content": content[]${bodyProjection(depth - 1)} }
    }`
      : "";
  return `{
    ...,
    _type == "image" => {
      _type, _key, alt, captionTitle, caption, displayWidth,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }${columns}
  }`;
}

const ARTICLE_QUERY = `*[_type == "post" && contentType == $contentType && slug.current == $slug][0]{
  ${SUMMARY_PROJECTION},
  "heroImage": heroImage{
    alt,
    "url": asset->url,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  updatedAt,
  highlights,
  "pdfUrl": pdfFile.asset->url,
  flipbookUrl,
  "seoTitle": seo.metaTitle,
  "body": body[]${bodyProjection(MAX_COLUMN_DEPTH)}
}`;

const RELATED_QUERY = `*[_type == "post" && contentType == $contentType && defined(slug.current) && slug.current != $slug]
  | order(publishedAt desc)[0...$limit] { ${SUMMARY_PROJECTION} }`;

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
  heroImage?: RawImage | null;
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

/**
 * Sections published without a byline (marketing review, 23 Dec 2026: "Remove author's name in
 * case studies"). The author stays in Sanity; it is just not shown, nor sent to OG / JSON-LD.
 */
const SECTIONS_WITHOUT_BYLINE: ReadonlySet<InsightContentType> = new Set(["caseStudy"]);

function toSummary(raw: RawSummary, contentType: InsightContentType): InsightSummary {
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
    author: SECTIONS_WITHOUT_BYLINE.has(contentType) ? null : toAuthor(raw.author),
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
  return Array.isArray(rows) ? rows.map((row) => toSummary(row, contentType)) : [];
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
  const summary = toSummary(raw, contentType);
  return {
    ...summary,
    heroImage: toImage(raw.heroImage, summary.title),
    updatedAt: raw.updatedAt ?? null,
    highlights: Array.isArray(raw.highlights) ? raw.highlights.filter(Boolean) : [],
    body: Array.isArray(raw.body) ? raw.body : [],
    pdfUrl: raw.pdfUrl ?? null,
    flipbookUrl: raw.flipbookUrl ?? null,
    seoTitle: raw.seoTitle ?? null,
    seoDescription: raw.seoDescription ?? null,
  };
}

/** Newest other articles in the same section, for the "Explore more" block. */
export async function getRelatedInsights(
  contentType: InsightContentType,
  excludeSlug: string,
  limit = 3
): Promise<InsightSummary[]> {
  const client = getSanityClient();
  if (!client) return [];
  const rows = await client.fetch<RawSummary[]>(RELATED_QUERY, {
    contentType,
    slug: excludeSlug,
    limit,
  });
  return Array.isArray(rows) ? rows.map((row) => toSummary(row, contentType)) : [];
}

const PROOF_BY_SERVICE_QUERY = `*[_type == "post"
  && contentType in ["caseStudy", "blog", "whitePaper", "newsletter"]
  && defined(slug.current)
  && $serviceSlug in services
] | order(publishedAt desc) {
  "id": _id,
  "slug": slug.current,
  "categorySlug": ${CATEGORY_SLUG},
  title,
  tag,
  "imageUrl": mainImage.asset->url,
  "imageAlt": mainImage.alt
}`;

const PARTNER_LOGO_RULES: Array<{ keyword: string; src: string; name: string }> = [
  { keyword: "databricks", src: "/media/partner-databricks.svg", name: "Databricks" },
  { keyword: "snowflake", src: "/media/partner-snowflake.svg", name: "Snowflake" },
  { keyword: "matillion", src: "/media/partner-matillion.svg", name: "Matillion" },
  { keyword: "mongodb", src: "/media/partner-mongodb.svg", name: "MongoDB" },
];

const PROOF_TYPE_LABELS: Record<InsightSlug, { type: string; cta: string; fallbackHeader: string }> = {
  "case-study": { type: "CASE STUDY", cta: "Read the case study", fallbackHeader: "Case study" },
  blogs: { type: "BLOG", cta: "Read the blog", fallbackHeader: "Blog article" },
  "white-paper": { type: "WHITE PAPER", cta: "Read the white paper", fallbackHeader: "White paper" },
  newsletter: { type: "NEWSLETTER", cta: "Read the newsletter", fallbackHeader: "Newsletter" },
};

interface RawProofPost {
  id: string;
  slug: string;
  categorySlug: InsightSlug;
  title?: string | null;
  tag?: string | null;
  imageUrl?: string | null;
  imageAlt?: string | null;
}

/**
 * Fetches published Sanity posts explicitly tagged with `serviceSlug`
 * via the 13-checkbox "Related Services" (`services`) field in Sanity Studio.
 * No keyword guessing — posts only appear when an editor checks the box.
 */
export async function getProofInsightsForService(
  serviceSlug: string
): Promise<ProofCardItem[]> {
  const client = getSanityClient();
  if (!client) return [];

  const rows = await client.fetch<RawProofPost[]>(PROOF_BY_SERVICE_QUERY, {
    serviceSlug,
  });
  if (!Array.isArray(rows) || rows.length === 0) return [];

  return rows.map((row) => {
    const title = row.title?.trim() ?? "";
    const lowerTitle = title.toLowerCase();
    const partner = PARTNER_LOGO_RULES.find((rule) =>
      lowerTitle.includes(rule.keyword)
    );
    const meta = PROOF_TYPE_LABELS[row.categorySlug] ?? PROOF_TYPE_LABELS.blogs;
    const tag = row.tag?.trim() ?? "";

    return {
      id: row.id,
      categorySlug: row.categorySlug,
      typeLabel: meta.type,
      headerLabel: partner ? (tag || meta.fallbackHeader) : meta.fallbackHeader,
      title,
      tag,
      thumbnailUrl: row.imageUrl ?? undefined,
      thumbnailAlt: row.imageAlt?.trim() || title,
      partnerLogo: partner?.src,
      partnerName: partner?.name,
      ctaLabel: meta.cta,
      href: ROUTES.INSIGHT_ARTICLE(row.categorySlug, row.slug),
    };
  });
}

/** Every [section, article] pair, for static generation. */
export async function getAllInsightArticleParams(): Promise<InsightArticleParams[]> {
  const client = getSanityClient();
  if (!client) return [];
  const rows = await client.fetch<InsightArticleParams[]>(PARAMS_QUERY);
  return Array.isArray(rows) ? rows : [];
}
