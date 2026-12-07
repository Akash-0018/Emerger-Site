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
  "data-foundations": {
    slug: "data-foundations",
    badge: "Data Foundations",
    titlePrefix: "Enterprise-grade foundations,",
    titleHighlight: "without the fragility.",
    description:
      "Your analytics are only as reliable as the pipelines beneath them. We design and engineer unified data architectures that ensure seamless ingestion, clean transformation, and dependable delivery, giving every team access to data they can actually trust.",
    heroImage: "/media/service-data-foundations.svg",
    heroImageAlt: "Data Foundations Architecture Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Architecture Design",
        description:
          "Enterprise-wide data blueprints spanning ingestion, storage, integration, and consumption layers.",
      },
      {
        num: "02",
        title: "Pipeline Engineering",
        description:
          "Reliable batch and streaming pipelines built for high throughput, resilience, and low latency.",
      },
      {
        num: "03",
        title: "Governance & Quality Frameworks",
        description:
          "Embedded data validation, lineage tracking, and access controls that keep your data accurate, compliant, and audit-ready.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Power Your",
    ctaTitleHighlight: "Next Move",
    ctaButtonLabel: "Talk to a Data Architect",
  },
  "data-modernization": {
    slug: "data-modernization",
    badge: "Data Modernization",
    titlePrefix: "Evolve your",
    titleHighlight: "data ecosystem",
    titleSuffix: "for what comes next",
    description:
      "Outdated systems slow everything down. We help organizations move from rigid, on-premise infrastructure to scalable, cloud-native data platforms with minimal disruption, turning legacy environments into agile engines for analytics, AI, and real-time decision-making.",
    heroImage: "/media/service-data-modernization.svg",
    heroImageAlt: "Cloud Data Modernization Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Cloud Platform Migration",
        description:
          "Seamless transition from legacy warehouses and silos to modern cloud data platforms.",
      },
      {
        num: "02",
        title: "Architecture Re-Engineering",
        description:
          "Redesigning data models and workflows for scalability, cost efficiency, and real-time analytics readiness.",
      },
      {
        num: "03",
        title: "Legacy Decommissioning",
        description:
          "Phased retirement of outdated systems with zero data loss and minimal operational disruption.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Modernize",
    ctaTitleHighlight: "With Confidence",
    ctaButtonLabel: "Schedule a Migration Review",
  },
  "data-operations": {
    slug: "data-operations",
    badge: "Data Operations",
    titlePrefix: "Data operations that run like",
    titleHighlight: "clockwork.",
    description:
      "Great data systems don't maintain themselves. Our DataOps services bring automation, observability, and continuous quality monitoring to your data pipelines so issues are caught before they reach downstream teams and your data stays reliable at scale.",
    heroImage: "/media/service-data-operations.svg",
    heroImageAlt: "DataOps Pipeline Observability Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Pipeline Orchestration & Automation",
        description:
          "CI/CD-driven data workflows with automated testing, scheduling, and deployment across environments.",
      },
      {
        num: "02",
        title: "Observability & Quality Monitoring",
        description:
          "Proactive anomaly detection, SLA tracking, and end-to-end lineage visibility across all data pipelines.",
      },
      {
        num: "03",
        title: "Performance & Cost Optimization",
        description:
          "Continuous tuning of compute, storage, and query workloads to maximize efficiency at scale.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Optimize Your",
    ctaTitleHighlight: "Data Operations",
    ctaButtonLabel: "Speak With Our DataOps Team",
  },
  "decision-intelligence": {
    slug: "decision-intelligence",
    badge: "Decision Intelligence",
    titlePrefix: "Put the",
    titleHighlight: "right insight",
    titleSuffix: "in front of every decision-maker.",
    description:
      "Data only creates value when the right people have the right insight at the moment of decision. We turn scattered data into clear, governed insights that leaders and teams can act on, whether through intuitive dashboards, executive-ready reporting, or embedded analytics built into the applications they already use.",
    heroImage: "/media/service-decision-intelligence.svg",
    heroImageAlt: "Decision Intelligence & BI Analytics Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Executive Reporting",
        description:
          "We transform raw data into structured, real-time business intelligence tailored to each leader's KPIs, frameworks, and decision workflows.",
      },
      {
        num: "02",
        title: "Self-Service & Conversational Analytics",
        description:
          "We empower business users with intuitive tools to explore data, build reports, and ask natural-language questions without waiting on IT or data teams.",
      },
      {
        num: "03",
        title: "Embedded Analytics",
        description:
          "We integrate analytics directly into core enterprise applications, portals, and workflows so insights are delivered in context without switching tools.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Power Your",
    ctaTitleHighlight: "Next Move",
    ctaButtonLabel: "Talk to a BI & Analytics Specialist",
  },
  "data-science": {
    slug: "data-science",
    badge: "Data Science",
    titlePrefix: "Put the science behind your data to work for",
    titleHighlight: "better business decisions.",
    description:
      "We help organizations move from retrospective reporting to forward-looking intelligence. By applying statistical modeling, predictive analytics, and machine learning to real business problems, we enable teams to anticipate outcomes, optimize operations, and act with greater speed and confidence.",
    heroImage: "/media/service-data-science.svg",
    heroImageAlt: "Data Science & Predictive Modeling Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Predictive Modeling",
        description:
          "We build forecasting and classification models that help teams anticipate demand, customer behavior, performance trends, and emerging risks.",
      },
      {
        num: "02",
        title: "Optimization & Recommendation",
        description:
          "We go beyond prediction to prescribe action using scenario modeling, recommendation engines, and optimization algorithms.",
      },
      {
        num: "03",
        title: "Model Operations",
        description:
          "We take models from prototype to production with MLOps, drift monitoring, retraining pipelines, and governance frameworks that keep models accurate over time.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Unlock Predictive",
    ctaTitleHighlight: "Possibilities",
    ctaButtonLabel: "Speak With Our Data Science Team",
  },
  "gen-ai": {
    slug: "gen-ai",
    badge: "Gen AI",
    titlePrefix: "Beyond Conversational AI Towards",
    titleHighlight: "Intelligent Enterprise Systems",
    description:
      "Generative AI is moving beyond standalone chat into intelligent systems that understand enterprise context, reason across complex data, and automate workflows. We help you design, build, and govern generative and agentic AI solutions built on reliable enterprise data.",
    heroImage: "/media/service-gen-ai.png",
    heroImageAlt: "Generative AI & Agentic Systems Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Agentic AI & Orchestration",
        description:
          "We design AI agents that plan multi-step tasks, interact with enterprise systems and tools, and carry out workflows with human-in-the-loop oversight.",
      },
      {
        num: "02",
        title: "Multimodal Knowledge Intelligence",
        description:
          "We build systems grounded in your proprietary enterprise knowledge, connecting documents, tables, images, and structured data into reliable answers.",
      },
      {
        num: "03",
        title: "Domain-Specific & Governed AI",
        description:
          "We tailor models and architectures to your industry and compliance needs, with guardrails, evaluation, and observability built in.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Unlock",
    ctaTitleHighlight: "Generative AI",
    ctaTitleSuffix: "Potential",
    ctaButtonLabel: "Explore Gen AI Use Cases",
  },
  "cloud-platform-services": {
    slug: "cloud-platform-services",
    badge: "Cloud Platform Services",
    titlePrefix: "Build once.",
    titleHighlight: "Scale anywhere.",
    description:
      "Enterprises need cloud environments that adapt as quickly as their business priorities. We architect and operate cloud platforms across AWS, Azure, and GCP that are modular, resilient, and built for modern workloads with governance and cost control baked in from day one.",
    heroImage: "/media/service-cloud-platform.png",
    heroImageAlt: "Multi-Cloud Platform Architecture Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Multi-Cloud Hosting",
        description:
          "Unified architecture across Azure, AWS, and GCP for flexibility and resilience.",
      },
      {
        num: "02",
        title: "Automation & Flexibility",
        description:
          "Infrastructure as Code (IaC) for consistent, automated provisioning and faster deployments.",
      },
      {
        num: "03",
        title: "Container & Application Hosting",
        description:
          "Managed Kubernetes and serverless platforms for modern, scalable application delivery.",
      },
      {
        num: "04",
        title: "Seamless Hybrid Integration",
        description:
          "Secure connectivity between on-premise systems and public cloud environments.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Power Your",
    ctaTitleHighlight: "Next Move",
    ctaButtonLabel: "Talk to a Cloud Architect",
  },
  "cloud-security-governance": {
    slug: "cloud-security-governance",
    badge: "Cloud Security & Governance",
    titlePrefix: "Security and control,",
    titleHighlight: "built into every layer.",
    description:
      "As workloads scale across the cloud, protecting identities, data, and compliance becomes critical. We design zero-trust security frameworks, automated policy governance, and continuous threat protection so your teams can innovate with confidence.",
    heroImage: "/media/service-cloud-security.png",
    heroImageAlt: "Cloud Security & Zero-Trust Governance Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Unified Identity & Access Management",
        description:
          "Zero-trust identity controls, single sign-on, and role-based access across cloud and hybrid environments.",
      },
      {
        num: "02",
        title: "Robust Data Governance",
        description:
          "Compliance and risk management frameworks using Microsoft Purview and automated policy enforcement.",
      },
      {
        num: "03",
        title: "End-to-End Cloud Security",
        description:
          "Continuous threat detection, posture management, and vulnerability remediation with Microsoft Defender for Cloud.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Secure Your",
    ctaTitleHighlight: "Cloud Environment",
    ctaButtonLabel: "Schedule a Security Assessment",
  },
  "infrastructure-services": {
    slug: "infrastructure-services",
    badge: "Infrastructure Services",
    titlePrefix: "Performance you can depend on,",
    titleHighlight: "around the clock.",
    description:
      "Some workloads can't afford to slow down or go offline. We design and manage enterprise infrastructure for high-demand environments with dedicated redundancy, workload-specific tuning, and proactive monitoring that keeps critical systems running at peak performance.",
    heroImage: "/media/service-infrastructure.png",
    heroImageAlt: "Enterprise Infrastructure & Server Architecture Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Scalable & Reliable Architecture",
        description:
          "Enterprise-grade infrastructure engineered for high availability, fault tolerance, and predictable growth.",
      },
      {
        num: "02",
        title: "Workload-Specific Hardware Optimization",
        description:
          "Custom compute, GPU, and FPGA acceleration tailored for AI/ML, high-performance computing, and real-time data processing.",
      },
      {
        num: "03",
        title: "Dedicated On-Premise Servers",
        description:
          "Enterprise-grade private infrastructure with full hardware lifecycle management and 24/7 operational support.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Power Your",
    ctaTitleHighlight: "Next Move",
    ctaButtonLabel: "Speak With an Infrastructure Expert",
  },
  "application-engineering": {
    slug: "application-engineering",
    badge: "Application Engineering",
    titlePrefix: "Intelligence built into the",
    titleHighlight: "systems you run on.",
    description:
      "We design, build, and modernize enterprise applications that power core business operations. By combining human-centered UX, modern cloud-native engineering, and AI-assisted delivery, we create software that is resilient, intuitive, and ready to evolve with your business.",
    heroImage: "/media/service-application-engineering.png",
    heroImageAlt: "Application Engineering & Modern Software Systems Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "UI Design & Prototyping",
        description:
          "User-centered interface design and interactive prototypes that align business goals with intuitive, accessible digital experiences.",
      },
      {
        num: "02",
        title: "Low-Code Development",
        description:
          "Rapid application delivery using modern low-code platforms to accelerate workflows while maintaining enterprise governance.",
      },
      {
        num: "03",
        title: "AI-Led SDLC",
        description:
          "AI-assisted engineering across requirements, coding, testing, and deployment to boost delivery speed and code quality.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Engineering Smarter Solutions for a",
    ctaTitleHighlight: "Better Tomorrow",
    ctaButtonLabel: "Discuss Your Application Needs",
  },
  "erp-services": {
    slug: "erp-services",
    badge: "ERP Services",
    titlePrefix: "From strategy to steady state, one partner for the full",
    titleHighlight: "ERP journey",
    description:
      "Whichever ERP platform you run, we stay with you across every stage from advisory and implementation to upgrades, integrations, and ongoing managed support so your core systems remain agile, reliable, and aligned with your business.",
    heroImage: "/media/service-erp-services.png",
    heroImageAlt: "Enterprise Resource Planning Systems Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "ERP Implementation",
        description:
          "End-to-end blueprinting, configuration, testing, and deployment of leading ERP platforms.",
      },
      {
        num: "02",
        title: "ERP Customization & Integration",
        description:
          "Tailored extensions, workflows, and API integrations connecting ERP with your broader enterprise ecosystem.",
      },
      {
        num: "03",
        title: "ERP Migration & Upgrades",
        description:
          "Seamless transitions from legacy ERP systems to modern cloud releases with minimal downtime.",
      },
      {
        num: "04",
        title: "ERP Managed Services",
        description:
          "Proactive monitoring, incident resolution, user support, and continuous enhancements post-go-live.",
      },
      {
        num: "05",
        title: "ERP Consulting & Strategy",
        description:
          "Process re-engineering, change management, and advisory roadmaps that maximize ERP ROI.",
      },
    ],
    erpPlatforms: {
      introBlue: "Emergere",
      introBold: "brings hands-on expertise",
      introRest:
        "across leading enterprise platforms, from implementation to ongoing support, so your systems integrate with your wider ERP landscape and keep pace as your business grows.",
      partners: [
        { name: "Workday", src: "/media/erp-workday.png" },
        { name: "PeopleSoft", src: "/media/erp-peoplesoft.png" },
        { name: "UKG", src: "/media/erp-ukg.png" },
        { name: "Avature", src: "/media/erp-avature.png" },
      ],
    },
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Engineering Smarter Solutions for a",
    ctaTitleHighlight: "Better Tomorrow",
    ctaButtonLabel: "Talk to an ERP Specialist",
  },
  "technology-staffing": {
    slug: "technology-staffing",
    badge: "Technology Staffing",
    titlePrefix: "Powering Your Growth with the Right",
    titleHighlight: "Tech Talent",
    description:
      "We connect enterprises with vetted technology professionals across data, cloud, AI, and application engineering. Whether you need specialized individuals or full delivery pods, we help you scale capability quickly without compromising quality.",
    heroImage: "/media/service-technology-staffing.png",
    heroImageAlt: "Technology Staffing & Engineering Teams Visualization",
    valueSectionPrefix: "What",
    valueSectionSuffix: "We Offer",
    valuePillars: [
      {
        num: "01",
        title: "AI and Data Talent",
        description:
          "Machine learning engineers, data engineers, data scientists, and analytics specialists vetted for real-world enterprise delivery.",
      },
      {
        num: "02",
        title: "Cloud, DevOps and Security Engineers",
        description:
          "Cloud architects, DevOps engineers, and cybersecurity specialists to modernize and safeguard your infrastructure.",
      },
      {
        num: "03",
        title: "Software Engineering and QA Teams",
        description:
          "Full-stack developers, UI/UX designers, and QA automation engineers ready to integrate into your delivery teams.",
      },
      {
        num: "04",
        title: "Flexible Hiring Models",
        description:
          "Contract, contract-to-hire, and dedicated pod engagements tailored to your project timeline and budget.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Build the Technology Team Your Next",
    ctaTitleHighlight: "Phase",
    ctaTitleSuffix: "Demands",
    ctaButtonLabel: "Find Your Tech Talent",
  },
};

export function getServiceBySlug(slug: string): ServiceDetailData | null {
  return SERVICE_DETAILS[slug] ?? null;
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICE_DETAILS);
}
