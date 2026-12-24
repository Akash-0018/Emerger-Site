import { ROUTES } from "@/lib/routes";
import type { InsightSlug } from "@/types/insight";

/**
 * Articles that service pages can cite as proof. Slugs match the posts in Sanity
 * (migrated from WordPress), so each card links straight to the full article.
 */
interface ProofInsight {
  slug: string;
  title: string;
  tag: string;
}

const PROOF_INSIGHTS: Record<string, ProofInsight> = {
  "cs-healthcare-patient-assist": {
    slug: "how-a-healthcare-technology-leader-built-patient-assist-analytics-across-45-isolated-hipaa-compliant-environments",
    title:
      "How a Healthcare Technology Leader Built Patient Assist Analytics Across 45 Isolated, HIPAA-Compliant Environments",
    tag: "Healthcare",
  },
  "cs-databricks-multi-erp": {
    slug: "unifying-a-federated-multi-erp-estate-with-a-databricks-native-lakehouse",
    title:
      "Unifying a Federated, Multi-ERP Estate with a Databricks-Native Lakehouse",
    tag: "Data Engineering",
  },
  "cs-snowflake-procurement": {
    slug: "how-a-global-enterprise-unified-procurement-intelligence-with-a-snowflake-native-analytics-platform",
    title:
      "How a Global Enterprise Unified Procurement Intelligence with a Snowflake-Native Analytics Platform",
    tag: "Analytics",
  },
  "cs-retail-data-architecture": {
    slug: "modernizing-retail-data-architecture-for-scalable-sla-driven-reporting",
    title:
      "Modernizing Retail Data Architecture for Scalable, SLA-Driven Reporting",
    tag: "Retail",
  },
  "cs-vendor-discount-agentic": {
    slug: "modernizing-vendor-discount-governance-with-agentic-automation",
    title: "Modernizing Vendor Discount Governance with Agentic Automation",
    tag: "Gen AI",
  },
  "blog-cloud-ai-workflows": {
    slug: "5-pillars-of-cloud-for-scalable-ai-workflows",
    title: "5 Pillars of Cloud for Scalable AI Workflows",
    tag: "Cloud & AI",
  },
  "blog-construction-supply-chain": {
    slug: "how-emergere-technologies-is-reshaping-construction-supply-chain-management",
    title:
      "How Emergere Technologies is Reshaping Construction Supply Chain Management",
    tag: "Supply Chain",
  },
  "wp-healthcare-product-master": {
    slug: "white-paper-product-master-data-the-untapped-margin-opportunity-in-us-healthcare-supply-chains",
    title:
      "Product Master Data & The Untapped Margin Opportunity in US Healthcare Supply Chains",
    tag: "Healthcare",
  },
  "wp-metl-dpc-azure": {
    slug: "white-paper-metl-migration-to-data-productivity-cloud-dpc-a-hybrid-azure-strategy-for-retail-customer",
    title:
      "METL Migration To Data Productivity Cloud (DPC): A Hybrid Azure Strategy For Retail Customer",
    tag: "Cloud & Data",
  },
  "wp-legacy-to-predictive": {
    slug: "whitepaper-the-journey-from-legacy-data-models-to-modern-proactive-and-predictive-data-models",
    title:
      "The Journey from Legacy Data Models to Modern Proactive and Predictive Data Models",
    tag: "Data Modernization",
  },
};

export interface ProofCardItem {
  id: string;
  categorySlug: InsightSlug;
  typeLabel: string;
  headerLabel: string;
  title: string;
  tag: string;
  partnerLogo?: string;
  partnerName?: string;
  ctaLabel: string;
  href: string;
}

interface InsightRef {
  category: InsightSlug;
  id: string;
  headerLabel: string;
  partnerLogo?: string;
  partnerName?: string;
}

const DEFAULT_REFS: InsightRef[] = [
  {
    category: "case-study",
    id: "cs-databricks-multi-erp",
    headerLabel: "Lakehouse case study",
    partnerLogo: "/media/partner-databricks.svg",
    partnerName: "Databricks",
  },
  {
    category: "case-study",
    id: "cs-snowflake-procurement",
    headerLabel: "Procurement case study",
    partnerLogo: "/media/partner-snowflake.svg",
    partnerName: "Snowflake",
  },
  {
    category: "case-study",
    id: "cs-retail-data-architecture",
    headerLabel: "Retail architecture case study",
  },
];

const SERVICE_PROOF_REFS: Record<string, InsightRef[]> = {
  "data-strategy": [
    {
      category: "case-study",
      id: "cs-databricks-multi-erp",
      headerLabel: "Lakehouse case study",
      partnerLogo: "/media/partner-databricks.svg",
      partnerName: "Databricks",
    },
    {
      category: "case-study",
      id: "cs-snowflake-procurement",
      headerLabel: "Procurement case study",
      partnerLogo: "/media/partner-snowflake.svg",
      partnerName: "Snowflake",
    },
    {
      category: "white-paper",
      id: "wp-legacy-to-predictive",
      headerLabel: "Data strategy white paper",
    },
  ],
  "data-foundations": [
    {
      category: "case-study",
      id: "cs-databricks-multi-erp",
      headerLabel: "Lakehouse case study",
      partnerLogo: "/media/partner-databricks.svg",
      partnerName: "Databricks",
    },
  ],
  "data-modernization": [
    {
      category: "case-study",
      id: "cs-snowflake-procurement",
      headerLabel: "Procurement case study",
      partnerLogo: "/media/partner-snowflake.svg",
      partnerName: "Snowflake",
    },
    {
      category: "white-paper",
      id: "wp-metl-dpc-azure",
      headerLabel: "Hybrid migration white paper",
      partnerLogo: "/media/partner-matillion.svg",
      partnerName: "Matillion",
    },
    {
      category: "white-paper",
      id: "wp-legacy-to-predictive",
      headerLabel: "Modernization white paper",
    },
  ],
  "data-operations": [
    {
      category: "case-study",
      id: "cs-retail-data-architecture",
      headerLabel: "SLA reporting case study",
    },
    {
      category: "case-study",
      id: "cs-healthcare-patient-assist",
      headerLabel: "Healthcare telemetry case study",
    },
    {
      category: "case-study",
      id: "cs-databricks-multi-erp",
      headerLabel: "Lakehouse case study",
      partnerLogo: "/media/partner-databricks.svg",
      partnerName: "Databricks",
    },
  ],
  "decision-intelligence": [
    {
      category: "case-study",
      id: "cs-snowflake-procurement",
      headerLabel: "Procurement case study",
      partnerLogo: "/media/partner-snowflake.svg",
      partnerName: "Snowflake",
    },
    {
      category: "case-study",
      id: "cs-retail-data-architecture",
      headerLabel: "Retail analytics case study",
    },
    {
      category: "white-paper",
      id: "wp-legacy-to-predictive",
      headerLabel: "Predictive models white paper",
    },
  ],
  "data-science": [
    {
      category: "case-study",
      id: "cs-healthcare-patient-assist",
      headerLabel: "AI analytics case study",
    },
    {
      category: "white-paper",
      id: "wp-legacy-to-predictive",
      headerLabel: "Predictive models white paper",
    },
    {
      category: "blogs",
      id: "blog-cloud-ai-workflows",
      headerLabel: "AI workflows blog",
    },
  ],
  "gen-ai": [
    {
      category: "case-study",
      id: "cs-vendor-discount-agentic",
      headerLabel: "Agentic AI case study",
    },
    {
      category: "case-study",
      id: "cs-healthcare-patient-assist",
      headerLabel: "Virtual agent case study",
    },
    {
      category: "blogs",
      id: "blog-cloud-ai-workflows",
      headerLabel: "Scalable AI blog",
    },
  ],
  "cloud-platform-services": [
    {
      category: "blogs",
      id: "blog-cloud-ai-workflows",
      headerLabel: "Cloud & AI blog",
    },
    {
      category: "white-paper",
      id: "wp-metl-dpc-azure",
      headerLabel: "Hybrid Azure white paper",
      partnerLogo: "/media/partner-matillion.svg",
      partnerName: "Matillion",
    },
    {
      category: "case-study",
      id: "cs-databricks-multi-erp",
      headerLabel: "Lakehouse case study",
      partnerLogo: "/media/partner-databricks.svg",
      partnerName: "Databricks",
    },
  ],
  "cloud-security-governance": [
    {
      category: "case-study",
      id: "cs-healthcare-patient-assist",
      headerLabel: "HIPAA governance case study",
    },
    {
      category: "case-study",
      id: "cs-vendor-discount-agentic",
      headerLabel: "Governance case study",
    },
    {
      category: "blogs",
      id: "blog-cloud-ai-workflows",
      headerLabel: "Cloud security blog",
    },
  ],
  "infrastructure-services": [
    {
      category: "white-paper",
      id: "wp-metl-dpc-azure",
      headerLabel: "Azure AKS white paper",
      partnerLogo: "/media/partner-matillion.svg",
      partnerName: "Matillion",
    },
    {
      category: "blogs",
      id: "blog-cloud-ai-workflows",
      headerLabel: "Cloud infrastructure blog",
    },
    {
      category: "case-study",
      id: "cs-retail-data-architecture",
      headerLabel: "Scalable infra case study",
    },
  ],
  "application-engineering": [
    {
      category: "case-study",
      id: "cs-vendor-discount-agentic",
      headerLabel: "Automation case study",
    },
    {
      category: "blogs",
      id: "blog-construction-supply-chain",
      headerLabel: "Supply chain blog",
    },
    {
      category: "case-study",
      id: "cs-healthcare-patient-assist",
      headerLabel: "Healthcare platform case study",
    },
  ],
  "erp-services": [
    {
      category: "case-study",
      id: "cs-databricks-multi-erp",
      headerLabel: "Multi-ERP case study",
      partnerLogo: "/media/partner-databricks.svg",
      partnerName: "Databricks",
    },
    {
      category: "case-study",
      id: "cs-snowflake-procurement",
      headerLabel: "Procurement case study",
      partnerLogo: "/media/partner-snowflake.svg",
      partnerName: "Snowflake",
    },
    {
      category: "white-paper",
      id: "wp-healthcare-product-master",
      headerLabel: "ERP data white paper",
    },
  ],
  "technology-staffing": DEFAULT_REFS,
};

const TYPE_LABELS: Record<InsightSlug, { type: string; cta: string }> = {
  "case-study": { type: "CASE STUDY", cta: "Read the case study" },
  blogs: { type: "BLOG", cta: "Read the blog" },
  "white-paper": { type: "WHITE PAPER", cta: "Read the white paper" },
  newsletter: { type: "NEWSLETTER", cta: "Read the newsletter" },
};

export function getProofItemsForService(serviceSlug: string): ProofCardItem[] {
  const refs = SERVICE_PROOF_REFS[serviceSlug] ?? DEFAULT_REFS;
  const items: ProofCardItem[] = [];

  for (const ref of refs) {
    const entry = PROOF_INSIGHTS[ref.id];
    if (!entry) continue;
    const labels = TYPE_LABELS[ref.category];
    items.push({
      id: ref.id,
      categorySlug: ref.category,
      typeLabel: labels.type,
      headerLabel: ref.headerLabel,
      title: entry.title,
      tag: entry.tag,
      partnerLogo: ref.partnerLogo,
      partnerName: ref.partnerName,
      ctaLabel: labels.cta,
      href: ROUTES.INSIGHT_ARTICLE(ref.category, entry.slug),
    });
  }

  return items;
}
