import type { IndustryDetailData } from "@/types/industry";

export const INDUSTRY_DETAILS: Record<string, IndustryDetailData> = {
  manufacturing: {
    slug: "manufacturing",
    badge: "Manufacturing",
    titlePrefix: "Intelligence from supplier to",
    titleHighlight: "shop floor.",
    description:
      "Manufacturers face supply volatility, shifting trade policies and hidden production losses, made worse by fragmented ERP, plant and supplier data. Without a trusted data foundation, AI delivers limited value.",
    heroImage: "/media/industry-manufacturing.png",
    heroImageAlt: "Smart manufacturing robotics and quality analytics",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Help",
    capabilitiesTitleHighlight: "Manufacturing Organizations",
    capabilities: [
      {
        num: "01",
        title: "Unified Data & Modernization",
        description:
          "We connect ERP, MES, SCADA, warehouse and logistics data with legacy systems on modern, governed platforms for end-to-end visibility and AI-ready reporting.",
      },
      {
        num: "02",
        title: "Product, Demand & Procurement Intelligence",
        description:
          "We standardize product and material records, forecast demand, optimize inventory and routes, and analyze spend, suppliers and contracts to protect margins.",
      },
      {
        num: "03",
        title: "Smart Factory Operations & Quality",
        description:
          "We use predictive maintenance and computer vision to reduce downtime, defects and scrap, with batch traceability for faster root-cause analysis and recalls.",
      },
      {
        num: "04",
        title: "Responsible AI & Decision Support",
        description:
          "We apply AI and automation to anticipate disruptions and speed decisions, with human review, decision logging and ongoing platform support.",
      },
    ],
    diagram: {
      cardImages: {
        top: "/media/manufacturing-production.svg",
        middle: "/media/manufacturing-systems.svg",
        bottom: "/media/manufacturing-quality.svg",
      },
      topCard: {
        title: "Production",
        items: ["Throughput Tracking", "Yield Monitoring", "Downtime Alerts"],
      },
      middleCard: {
        title: "Systems",
        moreLabel: "+ more",
      },
      bottomCard: {
        title: "Quality",
        checks: [
          "Defect Detection",
          "Predictive Maintenance",
          "Scrap Reduction",
        ],
      },
    },
    ctaEyebrow: "Empowering Every Industry",
    ctaTitlePrefix: "Unlock smarter, more visible\n",
    ctaTitleHighlight: "manufacturing operations.",
    ctaButtonLabel: "Talk to our manufacturing analytics team",
  },
  retail: {
    slug: "retail",
    badge: "Retail",
    titlePrefix: "Turn retail data into",
    titleHighlight: "confident decisions.",
    description:
      "Retail leaders face increasing pressure to sustain growth and protect margins amid cautious consumer spending, rising input costs and tariff-driven cost pressures. Fragmented systems, inconsistent reporting and limited cost visibility continue to constrain critical decisions across pricing, assortment planning, inventory and supplier management. Deploying AI without addressing these data gaps risks limiting efficiency gains and eroding anticipated margins. Retailers gaining a competitive edge are prioritising data readiness, integration and governance to enable demand forecasting, pricing intelligence and inventory optimisation.",
    heroImage: "/media/industry-retail.png",
    heroImageAlt: "Retail store analytics and omnichannel intelligence",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Help",
    capabilitiesTitleHighlight: "Retailers",
    capabilities: [
      {
        num: "01",
        title: "Unified Retail Data & AI Modernization",
        description:
          "We unify retail data and modernize cloud platforms using AI-enabled data engineering and advanced analytics to deliver trusted, real-time insights and consistent KPIs.",
      },
      {
        num: "02",
        title: "Inventory & Demand Intelligence",
        description:
          "We leverage predictive analytics and AI-driven forecasting to optimize replenishment, inventory allocation and demand planning—reducing stockouts, excess inventory and markdowns.",
      },
      {
        num: "03",
        title: "Customer & Product Intelligence",
        description:
          "We apply AI, customer analytics and recommendation models to enable personalized experiences, smarter promotions and enriched product catalogs that drive engagement and sales.",
      },
      {
        num: "04",
        title: "Margin & Vendor Intelligence",
        description:
          "We combine advanced analytics and intelligent automation to improve margin visibility, validate vendor terms, identify leakage and optimize supplier performance.",
      },
    ],
    diagram: {
      cardImages: {
        top: "/media/retail-inventory.svg",
        middle: "/media/retail-channels.svg",
        bottom: "/media/retail-ai.svg",
      },
      topCard: {
        title: "Inventory",
        items: ["Stock Visibility", "Smart Replenishment", "Shelf Availability"],
      },
      middleCard: {
        title: "Channels",
        moreLabel: "+ more",
      },
      bottomCard: {
        title: "Retail AI",
        checks: [
          "Demand Forecasting",
          "Margin Optimization",
          "Customer Personalization",
        ],
      },
    },
    ctaEyebrow: "Empowering Every Industry",
    ctaTitlePrefix: "Ready to protect margin and \nknow your",
    ctaTitleHighlight: "customer",
    ctaTitleSuffix: "better?",
    ctaButtonLabel: "Let's unlock greater value",
  },
  healthcare: {
    slug: "healthcare",
    badge: "Healthcare",
    titlePrefix: "From Data Integrity to",
    titleHighlight: "Intelligent Healthcare",
    description:
      "Healthcare organisations are under pressure to sustain clinical quality as costs rise and reimbursement tightens. Fragmented product data, limited audit trails, and inconsistent financial reporting weaken cost visibility, while gaps in AI governance add compliance risk. Trusted, auditable data foundations make AI responsible and procurement measurably more efficient.",
    heroImage: "/media/industry-healthcare.png",
    heroImageAlt: "Healthcare clinical analytics and compliant data systems",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Help",
    capabilitiesTitleHighlight: "Healthcare Organizations",
    capabilities: [
      {
        num: "01",
        title: "Governed, Compliant Data Foundations",
        description:
          "Compliance built into the architecture. Each organisation's data stays within its own boundary, with access controls and audit logging, so analytics scale across facilities without crossing regulatory lines.",
      },
      {
        num: "02",
        title: "Operational and Performance Analytics",
        description:
          "We create the persisted, reportable history that finance and operations need, with standardised dashboards for volumes, success rates, response times, and trends. Adding a facility is a rollout, not a new build.",
      },
      {
        num: "03",
        title: "Product Master Data and Clinical Catalog Intelligence",
        description:
          'We clean and "Goldenize" large item catalogs, removing duplicates, extracting missing clinical and regulatory attributes, and publishing one trusted record with full lineage to every source.',
      },
      {
        num: "04",
        title: "Supply Chain and Procurement Intelligence",
        description:
          "Consolidated supplier spend across systems and facilities reveals contract leakage and substitution candidates, replacing quarterly manual reconciliation with live analysis.",
      },
      {
        num: "05",
        title: "Responsible AI on Healthcare Data",
        description:
          "AI limited to what the source text explicitly states, with confidence scoring, human review of borderline cases, and full decision logging. Processing stays inside your environment.",
      },
      {
        num: "06",
        title: "Platform Modernisation and Sustained Delivery",
        description:
          "We connect modern data platforms to the ERPs and legacy systems you run and keep them dependable after launch, with phased delivery, quality controls, and ongoing stewardship.",
      },
    ],
    diagram: {
      cardImages: {
        top: "/media/healthcare-compliance.svg",
        middle: "/media/healthcare-facilities.svg",
        bottom: "/media/healthcare-analytics.svg",
      },
      topCard: {
        title: "Compliance",
        items: ["Data Governance", "Access Controls", "Audit Logging"],
      },
      middleCard: {
        title: "Facilities",
        moreLabel: "+ more",
      },
      bottomCard: {
        title: "Analytics",
        checks: [
          "Performance Dashboards",
          "Clinical Catalog Quality",
          "Procurement Savings",
        ],
      },
    },
    ctaEyebrow: "Empowering Every Industry",
    ctaTitlePrefix: "Uncover hidden risks and \nvalue in your",
    ctaTitleHighlight: "healthcare data.",
    ctaButtonLabel: "Explore Your Data Potential",
  },
  "banking-financial-services": {
    slug: "banking-financial-services",
    badge: "Banking & Financial services",
    titlePrefix: "Turning Financial Data into\n",
    titleHighlight: "Controlled, Compliant Growth",
    description:
      "Financial institutions are under pressure to cut cost-to-serve and meet tighter regulation while fraud and model risk grow. Fragmented data and legacy platforms slow reporting, product launches, and AI adoption. Trusted, auditable foundations on scalable platforms make AI responsible and efficiency measurable.",
    heroImage: "/media/industry-banking-financial-services.png",
    heroImageAlt: "Banking and financial services growth and risk intelligence",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Modernize",
    capabilitiesTitleHighlight: "Banking & Finance",
    capabilities: [
      {
        num: "01",
        title: "Governed, Compliant Data Foundations",
        description:
          "Compliance built into the architecture. Each institution's data stays within its own boundary, with access controls and audit logging, so analytics scale across entities and jurisdictions.",
      },
      {
        num: "02",
        title: "Customer and Account Master Data",
        description:
          "We unify records across core, lending, cards, and CRM systems into one trusted customer record with full lineage, ready for KYC, onboarding, and regulatory reporting.",
      },
      {
        num: "03",
        title: "Risk, Fraud and Regulatory Analytics",
        description:
          "Consolidated transaction and credit data lets teams spot anomalies and reporting gaps through live, auditable analysis instead of manual reconciliation.",
      },
      {
        num: "04",
        title: "Billing, Payments and Collections Engineering",
        description:
          "Recurring billing, flexible pricing, automated invoicing, and failed-payment recovery with scheduled retries and escalation. Volume scales through automation, not headcount.",
      },
      {
        num: "05",
        title: "Responsible AI on Financial Data",
        description:
          "AI limited to what the source data supports, with confidence scoring, human review of borderline cases, and full decision logging. Processing stays inside your environment.",
      },
      {
        num: "06",
        title: "Platform Modernisation and Sustained Delivery",
        description:
          "We connect modern platforms to core banking and payment systems and keep them dependable after launch, with phased delivery and ongoing stewardship.",
      },
    ],
    diagram: {
      cardImages: {
        top: "/media/banking-risk-fraud.svg",
        middle: "/media/banking-payments.svg",
        bottom: "/media/banking-insights.svg",
      },
      topCard: {
        title: "Risk & Fraud",
        items: ["Fraud Detection", "Regulatory Reporting", "KYC & Onboarding"],
      },
      middleCard: {
        title: "Payments",
        moreLabel: "+ more",
      },
      bottomCard: {
        title: "Insights",
        checks: [
          "Customer 360 View",
          "Collections Recovery",
          "Billing Automation",
        ],
      },
    },
    ctaEyebrow: "Empowering Every Industry",
    ctaTitlePrefix: "Ready to uncover hidden \nfinancial risks &",
    ctaTitleHighlight: "revenue",
    ctaTitleSuffix: "leaks?",
    ctaButtonLabel: "Request a data diagnostic",
  },
  "telecom-media": {
    slug: "telecom-media",
    badge: "Telecom & Media",
    titlePrefix: "Connected Networks Need",
    titleHighlight: "Connected Data",
    description:
      "Telecom, media, and technology organisations are under pressure to grow revenue while network, infrastructure, and content costs climb. Fragmented subscriber, usage, product, and content data weakens revenue visibility, while gaps in AI governance add privacy and regulatory risk. Trusted, auditable data foundations make AI responsible and revenue protection measurable.",
    heroImage: "/media/industry-telecom-media.png",
    heroImageAlt: "Connected telecom networks and media intelligence",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Transform",
    capabilitiesTitleHighlight: "Telecom & Media",
    capabilities: [
      {
        num: "01",
        title: "Governed, Compliant Data Foundations",
        description:
          "Privacy and compliance built into the architecture. Subscriber, usage, and product data stays within defined boundaries, with access controls and audit logging, so analytics scale across markets, tenants, and partners.",
      },
      {
        num: "02",
        title: "Network, Platform and Operational Analytics",
        description:
          "We create the persisted, reportable history that engineering, product, and finance need, with standardised dashboards for network quality, uptime, usage, and response times. Adding a market or service line is a rollout, not a new build.",
      },
      {
        num: "03",
        title: "Customer and Product Master Data",
        description:
          "We unify records across billing, CRM, and subscription platforms into one trusted record with full lineage, ready for churn analysis, pricing, targeting, and consent management.",
      },
      {
        num: "04",
        title: "Revenue Assurance and Content Intelligence",
        description:
          "Consolidated usage, billing, subscription, and rights data reveals revenue leakage, billing mismatches, and royalty discrepancies, replacing manual reconciliation with live analysis.",
      },
      {
        num: "05",
        title: "Responsible AI on Customer, Content and Product Data",
        description:
          "AI limited to what the source data supports, with confidence scoring, human review of borderline cases, and full decision logging. Processing stays inside your environment.",
      },
      {
        num: "06",
        title: "Platform Modernisation and Sustained Delivery",
        description:
          "We connect modern data platforms to billing systems, OSS/BSS stacks, and legacy applications and keep them dependable after launch, with phased delivery, quality controls, and ongoing stewardship.",
      },
    ],
    diagram: {
      cardImages: {
        top: "/media/telecom-network.svg",
        middle: "/media/telecom-platforms.svg",
        bottom: "/media/telecom-revenue.svg",
      },
      topCard: {
        title: "Network",
        items: ["Network Quality", "Uptime Monitoring", "Response Times"],
      },
      middleCard: {
        title: "Platforms",
        moreLabel: "+ more",
      },
      bottomCard: {
        title: "Revenue",
        checks: [
          "Leakage Detection",
          "Churn Prediction",
          "Royalty Reconciliation",
        ],
      },
    },
    ctaEyebrow: "Empowering Every Industry",
    ctaTitlePrefix: "Ready to connect intelligence \nwith",
    ctaTitleHighlight: "customer",
    ctaTitleSuffix: "value?",
    ctaButtonLabel: "Request a data diagnostic",
  },
};

export function getIndustryBySlug(slug: string): IndustryDetailData | null {
  return INDUSTRY_DETAILS[slug] ?? null;
}

export function getAllIndustrySlugs(): string[] {
  return Object.keys(INDUSTRY_DETAILS);
}
