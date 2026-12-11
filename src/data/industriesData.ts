import type { IndustryDetailData } from "@/types/industry";

export const INDUSTRY_DETAILS: Record<string, IndustryDetailData> = {
  "supply-chain": {
    slug: "supply-chain",
    badge: "Supply Chain",
    titlePrefix: "Intelligence across every link of the",
    titleHighlight: "supply chain.",
    description:
      "Supply chain leaders face increasing pressure from geopolitical volatility, shifting trade policies and operational uncertainty, with persistent gaps in disruption readiness and end-to-end supplier visibility. Fragmented ERP systems, inconsistent product master data, disconnected supplier records and delayed demand signals continue to undermine data integrity and decision-making. Deploying AI without addressing these foundational gaps limits its potential and business value.",
    heroImage: "/media/industry-supply-chain.png",
    heroImageAlt: "Connected global supply chain logistics and analytics",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Help",
    capabilitiesTitleHighlight: "Supply Chain Organizations",
    capabilities: [
      {
        num: "01",
        title: "Unified Supply Chain Data & Modernization",
        description:
          "We unify ERP, procurement, warehouse, inventory and logistics data through modern cloud and lakehouse platforms, delivering trusted KPIs, end-to-end visibility, consistent reporting and AI-ready data.",
      },
      {
        num: "02",
        title: "Product, Demand & Logistics Intelligence",
        description:
          "We leverage AI and predictive analytics to standardize product data, forecast demand, optimize inventory, improve transportation planning and route efficiency, and reduce fulfillment delays.",
      },
      {
        num: "03",
        title: "Procurement, Vendor & Cost Intelligence",
        description:
          "We enable spend analytics, supplier insights, freight cost analysis and automated contract validation to improve procurement decisions, optimize logistics costs, strengthen vendor governance and protect margins.",
      },
      {
        num: "04",
        title: "AI-Powered Decision Support & Transformation",
        description:
          "We combine generative AI, advanced analytics and intelligent automation to anticipate supply chain disruptions, optimize warehouse and logistics operations, accelerate ERP transitions and enable faster, data-driven decisions.",
      },
    ],
    diagram: {
      cardImages: {
        top: "/media/supply-chain-operations.svg",
        middle: "/media/supply-chain-integrations.svg",
        bottom: "/media/supply-chain-insights.svg",
      },
      topCard: {
        title: "Operations",
        items: ["Inventory Visibility", "Logistics Tracking", "Warehouse Efficiency"],
      },
      middleCard: {
        title: "Integrations",
        moreLabel: "+ more",
      },
      bottomCard: {
        title: "Insights",
        checks: [
          "Demand Forecast",
          "Cost Optimization",
          "Service Level Improvement",
        ],
      },
    },
    ctaEyebrow: "Empowering Every Industry",
    ctaTitlePrefix: "Ready to make your supply\nchain smarter &",
    ctaTitleHighlight: "more",
    ctaTitleSuffix: "visible?",
    ctaButtonLabel: "Talk to our supply chain analytics team",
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
  manufacturing: {
    slug: "manufacturing",
    badge: "Manufacturing",
    titlePrefix: "Build Smarter.",
    titleHighlight: "Manufacture Better.",
    description:
      "Disconnected plant, equipment and production data often conceal costly inefficiencies, downtime and quality issues. By connecting ERP, MES and sensor data, manufacturers gain clearer operational visibility, protect margins and build the trusted data foundation needed to power smarter, more efficient, AI-ready factories.",
    heroImage: "/media/industry-manufacturing.png",
    heroImageAlt: "Smart manufacturing robotics and quality analytics",
    capabilitiesEyebrow: "Our Capabilities",
    capabilitiesTitlePrefix: "How We Enable",
    capabilitiesTitleHighlight: "Smarter Manufacturing",
    capabilities: [
      {
        num: "01",
        title: "Connected, Governed Plant Data",
        description:
          "We unify data from ERP, MES, SCADA, and historian systems into one governed foundation, with access controls and audit logging. Analytics scale across plants, lines, and business units from a single source of truth.",
      },
      {
        num: "02",
        title: "Trusted Product and Material Records",
        description:
          "We clean and standardise item, material, and bill-of-materials records across plants, removing duplicates and publishing one trusted record with full lineage. The result is reliable costing, engineering change control, and compliance.",
      },
      {
        num: "03",
        title: "Predictive Maintenance and Operations Insight",
        description:
          "We integrate sensor, equipment, and production data to flag failures before they happen and track throughput, yield, and downtime. Rolling out to another plant is a repeatable deployment, not a new build.",
      },
      {
        num: "04",
        title: "Quality Assurance with Computer Vision",
        description:
          "Automated defect detection and quality analytics catch issues earlier on the line, cut scrap and rework, and keep compliance evidence audit-ready.",
      },
      {
        num: "05",
        title: "Batch Traceability and Recall Readiness",
        description:
          "We link raw material lots, process parameters, and finished goods into one traceable genealogy, so root-cause analysis and recall scoping take hours instead of weeks.",
      },
      {
        num: "06",
        title: "AI You Can Defend on the Factory Floor",
        description:
          "AI applied only where it can be justified, with confidence scoring, human review of borderline cases, and full decision logging. Processing stays inside your own environment.",
      },
      {
        num: "07",
        title: "Legacy-to-Modern Platform Delivery",
        description:
          "We connect modern data platforms to the legacy ERPs and shop-floor systems you run and keep them dependable after launch, with phased delivery, quality controls, and ongoing stewardship.",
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
    ctaTitlePrefix: "Ready to uncover hidden \ncosts and",
    ctaTitleHighlight: "downtime?",
    ctaButtonLabel: "Request a data diagnostic",
  },
};

export function getIndustryBySlug(slug: string): IndustryDetailData | null {
  return INDUSTRY_DETAILS[slug] ?? null;
}

export function getAllIndustrySlugs(): string[] {
  return Object.keys(INDUSTRY_DETAILS);
}
