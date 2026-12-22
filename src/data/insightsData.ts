import type { InsightCategoryData, InsightSlug } from "@/types/insight";

/**
 * Static copy for each Insights section (hero badge + description).
 * The articles themselves come from Sanity — see src/services/insights.service.ts.
 */
export const INSIGHTS_DATA: Record<InsightSlug, InsightCategoryData> = {
  "case-study": {
    slug: "case-study",
    contentType: "caseStudy",
    badge: "Case Study",
    description:
      "Explore how Emergere partners with global enterprises to modernize data platforms, scale AI systems, and deliver measurable business impact.",
  },
  blogs: {
    slug: "blogs",
    contentType: "blog",
    badge: "Blogs",
    description:
      "Practical insights from Emergere architects, data engineers, and AI practitioners on building resilient enterprise technology.",
  },
  "white-paper": {
    slug: "white-paper",
    contentType: "whitePaper",
    badge: "White Paper",
    description:
      "Comprehensive reference architectures, governance frameworks, and implementation playbooks authored by Emergere’s technology leaders.",
  },
  newsletter: {
    slug: "newsletter",
    contentType: "newsletter",
    badge: "News Letter",
    description:
      "Catch up on our quarterly milestones, customer collaborations, learning celebrations, and Echoes of Emergere.",
  },
};

const INSIGHT_SLUGS: InsightSlug[] = [
  "case-study",
  "blogs",
  "white-paper",
  "newsletter",
];

export function isInsightSlug(slug: string): slug is InsightSlug {
  return INSIGHT_SLUGS.some((validSlug) => validSlug === slug);
}

export function getInsightBySlug(slug: string): InsightCategoryData | null {
  return isInsightSlug(slug) ? INSIGHTS_DATA[slug] : null;
}

export function getAllInsightSlugs(): InsightSlug[] {
  return INSIGHT_SLUGS;
}
