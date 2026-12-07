import type { ServiceDetailData } from "@/types/service";

export const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  "data-strategy": {
    slug: "data-strategy",
    badge: "Data Strategy",
    titlePrefix: "Turn your business priorities into a clear",
    titleHighlight: "data roadmap.",
    description:
      "As enterprises generate and depend on increasing volumes of information, having a clear direction for managing, governing and leveraging data is essential. We help enterprises define and execute data strategies that connect business priorities with technology roadmaps, data architecture and governance frameworks.",
    heroImage: "/media/service-data-strategy.jpg",
    heroImageAlt:
      "3D glowing blue glass panels illustrating a structured enterprise data strategy roadmap",
    valueSectionPrefix: "How We",
    valueSectionSuffix: "Create Value",
    valuePillars: [
      {
        num: "01",
        title: "Vision & Roadmap",
        description:
          "Our Data & AI Roadmaps deliver a clear, prioritised path to business transformation, aligning data investments with strategic objectives. They define high-value opportunities and phased execution milestones.",
      },
      {
        num: "02",
        title: "Architecture & Platform Direction",
        description:
          "Our architecture and platform recommendations provide a scalable, secure and future-ready foundation for managing enterprise data. They enable seamless integration across cloud and legacy ecosystems.",
      },
      {
        num: "03",
        title: "Governance & Operating Model",
        description:
          "Our governance and operating model establish a trusted, consistent and compliant data ecosystem across the organisation. They strengthen data ownership, quality standards and regulatory readiness.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Turn your business priorities into a clear",
    ctaTitleHighlight: "data roadmap",
    ctaButtonLabel: "Book a data strategy conversation",
  },
};

export function getServiceBySlug(slug: string): ServiceDetailData | null {
  return SERVICE_DETAILS[slug] ?? null;
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICE_DETAILS);
}
