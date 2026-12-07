import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import {
  ALL_SERVICE_SLUGS,
  SERVICES_DETAIL_MAP,
} from "@/data/servicesData";
import { ServiceSlug } from "@/types/enums";

export function generateStaticParams() {
  return ALL_SERVICE_SLUGS.map((slug) => ({ slug }));
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DETAIL_MAP[slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
