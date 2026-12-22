import { notFound } from "next/navigation";
import { InsightDetailClient } from "@/components/insights/InsightDetailClient";
import { getAllInsightSlugs, getInsightBySlug } from "@/data/insightsData";
import { getInsightsByContentType } from "@/services/insights.service";

/** Re-check Sanity for new or edited articles every 5 minutes. */
export const revalidate = 300;

interface InsightDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllInsightSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) {
    return { title: "Insights | Emergere Technologies" };
  }
  return {
    title: `${insight.badge} | Insights | Emergere Technologies`,
    description: insight.description,
    alternates: { canonical: `/insights/${insight.slug}` },
  };
}

export default async function InsightDetailPage({
  params,
}: InsightDetailPageProps) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight) {
    notFound();
  }

  const entries = await getInsightsByContentType(insight.contentType);

  return <InsightDetailClient insight={insight} entries={entries} />;
}
