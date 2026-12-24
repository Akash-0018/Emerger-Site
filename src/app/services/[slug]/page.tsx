import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailClient } from "@/components/services/ServiceDetailClient";
import { getAllServiceSlugs, getServiceBySlug } from "@/data/servicesData";
import { getProofInsightsForService } from "@/services/insights.service";

/** Re-check Sanity for newly tagged/published Proof posts every 60 seconds. */
export const revalidate = 60;

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Emergere Technologies",
    };
  }

  return {
    title: `${service.badge} | Emergere Technologies`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const proofItems = await getProofInsightsForService(service.slug);

  return (
    <ServiceDetailClient
      key={service.slug}
      service={service}
      proofItems={proofItems}
    />
  );
}
