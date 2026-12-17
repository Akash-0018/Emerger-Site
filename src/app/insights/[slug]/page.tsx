import { notFound } from "next/navigation";
import { InsightDetailClient } from "@/components/insights/InsightDetailClient";
import { getAllInsightSlugs, getInsightBySlug } from "@/data/insightsData";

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

  return <InsightDetailClient insight={insight} />;
}
