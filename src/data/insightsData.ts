export type InsightSlug = "case-study" | "blogs" | "white-paper" | "newsletter";

export interface InsightEntry {
  id: string;
  tag: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
  authorAvatar?: string;
  summary: string;
  highlights: string[];
}

export interface InsightCategoryData {
  slug: InsightSlug;
  badge: string;
  description: string;
  entries: InsightEntry[];
}

export const INSIGHTS_DATA: Record<InsightSlug, InsightCategoryData> = {
  "case-study": {
    slug: "case-study",
    badge: "Case Study",
    description:
      "Explore how Emergere partners with global enterprises to modernize data platforms, scale AI systems, and deliver measurable business impact.",
    entries: [
      {
        id: "cs-healthcare-patient-assist",
        tag: "Healthcare",
        title:
          "How a Healthcare Technology Leader Built Patient Assist Analytics Across 45 Isolated, HIPAA-Compliant Environments",
        date: "Oct 13, 2026",
        readTime: "5 min read",
        image: "/media/industry-healthcare.png",
        summary:
          "As healthcare organizations adopt AI-driven patient communication and virtual agent workflows, understanding how those agents perform over time becomes essential.",
        highlights: [
          "Unified telemetry across 45 isolated HIPAA-compliant tenant environments",
          "Zero PHI exposure outside encrypted customer-managed boundaries",
          "Real-time resolution tracking and escalation analytics for care teams",
        ],
      },
      {
        id: "cs-databricks-multi-erp",
        tag: "Data Engineering",
        title:
          "Unifying a Federated, Multi-ERP Estate with a Databricks-Native Lakehouse",
        date: "Aug 21, 2026",
        readTime: "5 min read",
        image: "/media/service-data-foundations.png",
        summary:
          "Best practices for unifying a federated, multi-entity ERP estate across a nationally-connected, locally-branded services organization.",
        highlights: [
          "Standardized bronze-silver-gold ingestion across 12 regional ERPs",
          "Automated schema evolution and lineage governance via Unity Catalog",
          "Near-real-time executive P&L visibility across all operating units",
        ],
      },
      {
        id: "cs-snowflake-procurement",
        tag: "Analytics",
        title:
          "How a Global Enterprise Unified Procurement Intelligence with a Snowflake-Native Analytics Platform",
        date: "Jun 25, 2026",
        readTime: "5 min read",
        image: "/media/service-data-modernization.png",
        summary:
          "As organizations grow across geographies, business units, and enterprise systems, gaining a unified view of operational and spend data becomes increasingly challenging.",
        highlights: [
          "Consolidated supplier spend across global ERP and PO platforms",
          "Automated vendor normalization and category classification",
          "Actionable savings and contract-compliance dashboards",
        ],
      },
      {
        id: "cs-retail-data-architecture",
        tag: "Retail",
        title:
          "Modernizing Retail Data Architecture for Scalable, SLA-Driven Reporting",
        date: "Apr 29, 2026",
        readTime: "7 min read",
        image: "/media/industry-retail.png",
        summary:
          "A leading US retail organization with a large and diverse product portfolio, had long relied on a collection of fragmented data systems to manage its sales orders and inventory. Over time, what began as a manageable setup had grown into a web of inconsistent reports, scattered metrics, and limited cost visibility, making it increasingly difficult for the business to trust its own data....",
        highlights: [
          "Single source of truth for store, e-commerce, and warehouse inventory",
          "99.5% on-time SLA adherence for daily merchandising reports",
          "38% reduction in cloud compute cost through workload isolation",
        ],
      },
      {
        id: "cs-vendor-discount-agentic",
        tag: "Gen AI",
        title:
          "Modernizing Vendor Discount Governance with Agentic Automation",
        date: "Mar 30, 2026",
        readTime: "3 min read",
        image: "/media/service-gen-ai.png",
        summary:
          'A major Multi-Regional Home Furnishings Retailer who manages a vast network of vendor partnerships, each with specific contractual agreements regarding "Defective Allowances" (DFA), reached us with difficulties in managing these fluctuating discounts across thousands of product lines. These allowances are discounts provided by vendors to offset the costs of damaged or defective inventory.',
        highlights: [
          "Automated contract parsing and DFA rule extraction across vendor tiers",
          "Human-in-the-loop approval gates for exception handling",
          "70% faster reconciliation and leakage recovery",
        ],
      },
    ],
  },
  blogs: {
    slug: "blogs",
    badge: "Blogs",
    description:
      "Practical insights from Emergere architects, data engineers, and AI practitioners on building resilient enterprise technology.",
    entries: [
      {
        id: "blog-cloud-ai-workflows",
        tag: "Cloud & AI",
        title: "5 Pillars of Cloud for Scalable AI Workflows",
        date: "Mar 2, 2026",
        readTime: "8 min read",
        image: "/media/service-cloud-platform.png",
        authorAvatar: "/media/about-founder-portrait.png",
        summary:
          'Many organizations begin their AI journey with powerful ideas and impressive Pilot phase, but when data expands into petabytes, when latency requirements drop to milliseconds, and when deployment enters the labyrinth of enterprise security, the “lab-grown” AI often withers.',
        highlights: [
          "Elastic GPU/compute orchestration for training and low-latency inference",
          "Unified data pipelines with automated governance and lineage",
          "Zero-trust cloud security, private endpoints, and FinOps guardrails",
        ],
      },
      {
        id: "blog-construction-supply-chain",
        tag: "Supply Chain",
        title:
          "How Emergere Technologies is Reshaping Construction Supply Chain Management",
        date: "Feb 27, 2024",
        readTime: "3 min read",
        image: "/media/industry-supply-chain.png",
        authorAvatar: "/media/about-founder-portrait.png",
        summary:
          "How Emergere Technologies is Reshaping Construction Supply Chain Management Introduction The construction industry, known for its complex supply chains and dynamic market demands, often grapples with inefficiencies. These challenges have historically led to escalated costs and unwelcome delays. Addressing these issues head-on, Emergere Technologies has introduced an innovative solution for the United States’ largest construction",
        highlights: [
          "End-to-end material tracking across multi-tier suppliers and job sites",
          "Predictive delay alerts and automated procurement re-routing",
          "Unified ERP and logistics telemetry for real-time cost visibility",
        ],
      },
    ],
  },
  "white-paper": {
    slug: "white-paper",
    badge: "White Paper",
    description:
      "Comprehensive reference architectures, governance frameworks, and implementation playbooks authored by Emergere’s technology leaders.",
    entries: [
      {
        id: "wp-healthcare-product-master",
        tag: "Healthcare",
        title:
          "Product Master Data & The Untapped Margin Opportunity in US Healthcare Supply Chains",
        date: "",
        readTime: "",
        image: "/media/industry-healthcare.png",
        summary:
          "Every ERP upgrade, analytics initiative, and AI strategy is only as effective as the product data behind it. Yet for many healthcare organizations, poor product master data continues to erode operational efficiency and financial performance.",
        highlights: [
          "Standardizing item master taxonomy across clinical and procurement systems",
          "Eliminating duplicate SKUs and contract pricing leakage",
          "Enabling accurate spend analytics and automated ERP reconciliation",
        ],
      },
      {
        id: "wp-metl-dpc-azure",
        tag: "Cloud & Data",
        title:
          "METL Migration To Data Productivity Cloud (DPC): A Hybrid Azure Strategy For Retail Customer",
        date: "",
        readTime: "",
        image: "/media/service-cloud-platform.png",
        summary:
          "A leading retail organization successfully migrated its monolithic Matillion ETLworkloads from a constrained Azure Virtual Machine (VM) deployment to the elastic, modern Matillion Data Productivity Cloud (DPC). This strategic move, executed in partnership with Emergere Technologies, leveraged a hybrid architecture utilizing Azure Kubernetes Service (AKS) for containerized execution.",
        highlights: [
          "Containerized hybrid execution on Azure Kubernetes Service (AKS)",
          "Zero-downtime workload migration from legacy single-VM Matillion",
          "Elastic scaling for peak retail merchandising and inventory cycles",
        ],
      },
      {
        id: "wp-legacy-to-predictive",
        tag: "Data Modernization",
        title:
          "The Journey from Legacy Data Models to Modern Proactive and Predictive Data Models: Transforming Data Strategies for Agile, Insight-Driven Organizations",
        date: "",
        readTime: "",
        image: "/media/industry-supply-chain.png",
        summary:
          "This whitepaper explores the transformative journey of a large-scale building materials supplier in the United States that embraced data modernization to overcome operational inefficiencies and enhance decision-making. The modernization process involved cloud migration, data integration, and advanced analytics, which enabled the supplier to unlock valuable insights, streamline supply chain operations, and achieve informed decision-making capabilities.",
        highlights: [
          "Transitioning siloed legacy schemas into governed cloud data models",
          "Embedding predictive demand and supply chain forecasting",
          "Real-time operational dashboards for multi-region distribution",
        ],
      },
    ],
  },
  newsletter: {
    slug: "newsletter",
    badge: "News Letter",
    description:
      "Catch up on our quarterly milestones, customer collaborations, learning celebrations, and Echoes of Emergere.",
    entries: [
      {
        id: "nl-q3-2026",
        tag: "Q3 | 2026",
        title: "Q3-2026 News Letter",
        date: "Q3 2026",
        readTime: "4 min read",
        image: "/media/gptw-tech-conference.png",
        summary:
          "Q3 has been a quarter of remarkable momentum with exciting business prospects, stronger collaborations, new opportunities for upskilling, and, most importantly, more moments to celebrate our people.",
        highlights: [
          "Exciting business prospects and expanded client collaborations",
          "New upskilling tracks and technical certification milestones",
          "Celebrating our people across Coimbatore and Plano hubs",
        ],
      },
      {
        id: "nl-q2-2026",
        tag: "Q2 | 2026",
        title: "Q2-2026 News Letter",
        date: "Q2 2026",
        readTime: "4 min read",
        image: "/media/gptw-team-discussion.png",
        summary:
          "Q2 2026 was a celebration of growth in every sense. New beginnings, customer onboardings, employee recognitions, learning milestones, and our 8th anniversary celebrations made this a quarter filled with stories worth sharing.",
        highlights: [
          "8th anniversary celebrations across global engineering teams",
          "New customer onboardings and delivery recognitions",
          "Continuous learning milestones and leadership spotlights",
        ],
      },
      {
        id: "nl-q1-2026",
        tag: "Q1 | 2026",
        title: "Q1-2026 News Letter",
        date: "Q1 2026",
        readTime: "4 min read",
        image: "/media/gptw-womens-day.png",
        summary:
          "Q1 2026 had it all, celebrations, a GPTW hat-trick, client wins, and impactful academia collaborations. It was a quarter packed with moments that made us proud.",
        highlights: [
          "Great Place to Work hat-trick recognition",
          "Strategic enterprise client wins in data and AI",
          "Impactful academia collaborations and campus engagements",
        ],
      },
      {
        id: "nl-q4-2025",
        tag: "Q4 | 2025",
        title: "Q4-2025 News Letter",
        date: "Q4 2025",
        readTime: "4 min read",
        image: "/media/gptw-diwali-celebration.png",
        summary:
          "The final quarter of 2025 was a reflection of Emergere's evolving rhythm: From advancing technical excellence and reinforcing security awareness to celebrating people, partnerships, and wellbeing, the quarter captured the many ways Emergere continues to grow, together!",
        highlights: [
          "Advancing technical excellence and cloud security awareness",
          "Celebrating people, partnerships, and workplace wellbeing",
          "Year-end retrospectives and festive community moments",
        ],
      },
      {
        id: "nl-q3-2025",
        tag: "Q3 | 2025",
        title: "Q3-2025 News Letter",
        date: "Q3 2025",
        readTime: "4 min read",
        image: "/media/gptw-team-games.png",
        summary:
          "Q3 2025 at Emergere was a season of unstoppable growth and contagious energy. We welcomed fresh talent, celebrated milestones and watched our teams level up with new certifications and skills, amplifying our collective expertise.",
        highlights: [
          "Welcoming fresh engineering and data talent",
          "Team-wide cloud and AI certification achievements",
          "Milestone celebrations and collaborative team events",
        ],
      },
    ],
  },
};

const INSIGHT_SLUGS: InsightSlug[] = [
  "case-study",
  "blogs",
  "white-paper",
  "newsletter",
];

function isInsightSlug(slug: string): slug is InsightSlug {
  return INSIGHT_SLUGS.some((validSlug) => validSlug === slug);
}

export function getInsightBySlug(slug: string): InsightCategoryData | null {
  return isInsightSlug(slug) ? INSIGHTS_DATA[slug] : null;
}

export function getAllInsightSlugs(): InsightSlug[] {
  return INSIGHT_SLUGS;
}
