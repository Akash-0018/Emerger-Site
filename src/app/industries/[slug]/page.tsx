import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryDetailClient } from "@/components/industries/IndustryDetailClient";
import { getAllIndustrySlugs, getIndustryBySlug } from "@/data/industriesData";

export function generateStaticParams() {
  return getAllIndustrySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return {
    title: `${industry.badge} | Emergere Technologies`,
    description: industry.description,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return <IndustryDetailClient key={industry.slug} industry={industry} />;
}
