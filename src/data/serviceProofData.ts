import { INSIGHTS_DATA, type InsightSlug } from "@/data/insightsData";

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
    const category = INSIGHTS_DATA[ref.category];
    const entry = category?.entries.find((e) => e.id === ref.id);
    if (!entry) continue;
    const labels = TYPE_LABELS[ref.category];
    items.push({
      id: entry.id,
      categorySlug: ref.category,
      typeLabel: labels.type,
      headerLabel: ref.headerLabel,
      title: entry.title,
      tag: entry.tag,
      partnerLogo: ref.partnerLogo,
      partnerName: ref.partnerName,
      ctaLabel: labels.cta,
      href: `/insights/${ref.category}`,
    });
  }

  return items;
}
