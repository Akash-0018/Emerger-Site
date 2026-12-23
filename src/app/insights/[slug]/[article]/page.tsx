import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InsightArticleClient } from "@/components/insights/InsightArticleClient";
import { getInsightBySlug } from "@/data/insightsData";
import { ROUTES } from "@/lib/routes";
import {
  getAllInsightArticleParams,
  getInsightArticle,
  getRelatedInsights,
} from "@/services/insights.service";

/** Re-check Sanity for edits every 5 minutes; new slugs render on first visit. */
export const revalidate = 300;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://emergertech.com";

interface InsightArticlePageProps {
  params: Promise<{ slug: string; article: string }>;
}

export async function generateStaticParams() {
  return getAllInsightArticleParams();
}

export async function generateMetadata({
  params,
}: InsightArticlePageProps): Promise<Metadata> {
  const { slug, article: articleSlug } = await params;
  const category = getInsightBySlug(slug);
  const article = category
    ? await getInsightArticle(category.contentType, articleSlug)
    : null;

  if (!category || !article) {
    return { title: "Insights | Emergere Technologies" };
  }

  const title = article.seoTitle ?? article.title;
  const description = article.seoDescription ?? article.summary;
  const path = ROUTES.INSIGHT_ARTICLE(category.slug, article.slug);
  const ogImage = article.image
    ? `${article.image.url}?w=1200&h=630&fit=crop&auto=format`
    : undefined;

  return {
    title: `${title} | Emergere Technologies`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: `${SITE_URL}${path}`,
      title,
      description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? undefined,
      authors: article.author ? [article.author.name] : undefined,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { slug, article: articleSlug } = await params;
  const category = getInsightBySlug(slug);
  if (!category) {
    notFound();
  }

  const [article, related] = await Promise.all([
    getInsightArticle(category.contentType, articleSlug),
    getRelatedInsights(category.contentType, articleSlug, 3),
  ]);
  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription ?? article.summary,
    image: article.image ? [article.image.url] : undefined,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: article.author
      ? { "@type": "Person", name: article.author.name }
      : { "@type": "Organization", name: "Emergere Technologies" },
    publisher: {
      "@type": "Organization",
      name: "Emergere Technologies",
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}${ROUTES.INSIGHT_ARTICLE(category.slug, article.slug)}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <InsightArticleClient
        category={category}
        article={article}
        related={related}
      />
    </>
  );
}
