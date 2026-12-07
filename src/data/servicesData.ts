import { ServiceSlug } from "@/types/enums";

export interface ServiceCapabilityCard {
  num: string;
  title: string;
  description: string;
  showArrow?: boolean;
}

export interface ErpPartnerItem {
  name: string;
  src: string;
}

export interface ServiceDetailData {
  slug: ServiceSlug;
  eyebrow: string;
  headlineBefore: string;
  headlineBlue: string;
  headlineAfter?: string;
  lead: string;
  heroImage: string;
  sectionHeadingFirst: string;
  sectionHeadingBlue: string;
  sectionHeadingFlipped?: boolean;
  cards: ServiceCapabilityCard[];
  erpPlatformIntro?: {
    blueStart: string;
    darkMid: string;
    rest: string;
    partners: ErpPartnerItem[];
  };
  ctaHeadlineBefore: string;
  ctaHeadlineAccent: string;
  ctaHeadlineAfter?: string;
  ctaButtonText: string;
}

export const SERVICES_DETAIL_MAP: Record<ServiceSlug, ServiceDetailData> = {
  [ServiceSlug.DATA_FOUNDATIONS]: {
    slug: ServiceSlug.DATA_FOUNDATIONS,
    eyebrow: "Data Foundations",
    headlineBefore: "Build the foundation for connected, ",
    headlineBlue: "intelligent enterprises.",
    lead: "As enterprises manage growing data across diverse systems, bringing it together securely and consistently is essential. We build modern data ecosystems that simplify complexity, improve data quality and enable seamless integration, creating scalable, governed foundations for analytics, AI adoption and evolving business needs.",
    heroImage: "/media/service-data-foundations.svg",
    sectionHeadingFirst: "How We",
    sectionHeadingBlue: "Create Value",
    sectionHeadingFlipped: true,
    cards: [
      {
        num: "01",
        title: "Data Platform Engineering",
        description:
          "We design and build modern data platforms, from cloud warehouses to lake house architectures, that handle structured and unstructured data, real-time streams and heavy",
        showArrow: true,
      },
      {
        num: "02",
        title: "Data Integration & Pipelines",
        description:
          "We engineer the pipelines that bring data from ERPs, applications, files and external sources into a single, consistent flow. Reusable, configuration-driven frameworks",
        showArrow: true,
      },
      {
        num: "03",
        title: "Data Quality & Governance",
        description:
          "We build quality checks, lineage, security and access controls directly into the foundation, along with a shared set of business definitions so every team reads",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Build a data foundation that scales with ",
    ctaHeadlineAccent: "your business",
    ctaButtonText: "Talk to our data engineering team",
  },

  [ServiceSlug.DATA_MODERNIZATION]: {
    slug: ServiceSlug.DATA_MODERNIZATION,
    eyebrow: "Data Modernization",
    headlineBefore: "Transform your legacy environments into ",
    headlineBlue: "platforms for future growth.",
    lead: "As business needs evolve, legacy data environments struggle to deliver agility, scalability and real-time intelligence. Disconnected systems, rising costs and complex migrations slow innovation. Emergere modernizes data ecosystems through cloud migration, platform transformation and architectural re-engineering.",
    heroImage: "/media/service-data-modernization.svg",
    sectionHeadingFirst: "How We",
    sectionHeadingBlue: "Create Value",
    sectionHeadingFlipped: true,
    cards: [
      {
        num: "01",
        title: "Modernization & Portfolio Optimization",
        description:
          "We assess your current data estate against business value, cost and risk, to rationalize it into a clear modernization portfolio. Each workload is assigned a disposition",
        showArrow: true,
      },
      {
        num: "02",
        title: "Platform Transformation & Re-Architecture",
        description:
          "We move beyond lift-and-shift to re-architect data platforms as cloud-native, scalable and cost-efficient environments. Modern architectures, open standards",
        showArrow: true,
      },
      {
        num: "03",
        title: "Migration Assurance & Value Realization",
        description:
          "We execute in phased waves with parallel runs, reconciliation and rollback controls, so continuity and data integrity are protected throughout.",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Discover and Unlock the Power of ",
    ctaHeadlineAccent: "Your Data",
    ctaButtonText: "Talk to our data team",
  },

  [ServiceSlug.DATA_OPERATIONS]: {
    slug: ServiceSlug.DATA_OPERATIONS,
    eyebrow: "Data Operations",
    headlineBefore: "Uphold your enterprise ",
    headlineBlue: "data reliable",
    lead: "As data becomes central to everyday business decisions and AI-driven processes, maintaining its quality, availability and reliability is crucial. Emergere enables proactive and streamlined data operations through continuous monitoring, automation, performance optimization and data observability.",
    heroImage: "/media/service-data-operations.svg",
    sectionHeadingFirst: "How We",
    sectionHeadingBlue: "Create Value",
    sectionHeadingFlipped: true,
    cards: [
      {
        num: "01",
        title: "Observability & Service Assurance",
        description:
          "We monitor pipelines, platforms and data products continuously against defined service levels, with alerting, root-cause analysis and incident response built in Issues are detected",
        showArrow: true,
      },
      {
        num: "02",
        title: "Quality, Lineage & Control",
        description:
          "We embed automated quality checks, reconciliation, lineage tracking and access controls directly into operational workflows. Every figure can be traced to its",
        showArrow: true,
      },
      {
        num: "03",
        title: "Automation & Operational Efficiency",
        description:
          "We automate deployment, testing and recurring tasks through DataOps practices, and continuously tune performance and platform spend. Operations",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Streamline Your ",
    ctaHeadlineAccent: "Data Ecosystem",
    ctaButtonText: "Talk to our team",
  },

  [ServiceSlug.DECISION_INTELLIGENCE]: {
    slug: ServiceSlug.DECISION_INTELLIGENCE,
    eyebrow: "Decision Intelligence",
    headlineBefore: "Put the ",
    headlineBlue: "right insight",
    headlineAfter: " in front of every decision-maker.",
    lead: "Data only creates value when the right person sees the right answer at the moment of decision. We turn trusted data into clear, governed insight that leaders and teams can act on, through a dashboard, a question asked in plain language or analytics built into the applications they already use.",
    heroImage: "/media/service-decision-intelligence.svg",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "Executive Reporting",
        description:
          "We define the metrics that reflect how your business measures success and build role-based dashboards and reports around the decisions each audience must make, from the",
        showArrow: true,
      },
      {
        num: "02",
        title: "Self-Service & Conversational Analytics",
        description:
          "We give business users the freedom to explore data, build their own views and ask questions in plain language, inside certified data models and role-based access. The",
        showArrow: true,
      },
      {
        num: "03",
        title: "Embedded Analytics",
        description:
          "We build analytics directly into the applications, portals and workflows where decisions are made, for employees, customers and partners alike. Each audience sees only",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Power Your ",
    ctaHeadlineAccent: "Next Move",
    ctaButtonText: "Talk to our analytics team",
  },

  [ServiceSlug.GEN_AI]: {
    slug: ServiceSlug.GEN_AI,
    eyebrow: "Gen AI",
    headlineBefore: "Beyond Conversational AI Towards ",
    headlineBlue: "Intelligent Enterprise Systems",
    lead: "Enterprise AI is evolving beyond conversations into intelligent systems that understand information, reason across business data, and execute workflows. We build secure, accountable generative and agentic AI grounded in your enterprise data, capable of working across text, images, and structured records.",
    heroImage: "/media/service-gen-ai.png",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "Agentic AI & Orchestration",
        description:
          "We design AI agents that plan multi-step tasks, use your enterprise systems and tools, and carry work through to completion, with coordinated agents handling larger",
        showArrow: true,
      },
      {
        num: "02",
        title: "Multimodal Knowledge Intelligence",
        description:
          "We build assistants grounded in your governed enterprise knowledge, drawing on documents, tables, images and structured data together . Every answer is",
        showArrow: true,
      },
      {
        num: "03",
        title: "Domain-Specific & Governed AI",
        description:
          "We tailor models and architectures to your domain and your data, choosing the effective model for each task to improve accuracy and control cost, including private",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Unlock ",
    ctaHeadlineAccent: "Generative AI",
    ctaHeadlineAfter: " Potential",
    ctaButtonText: "Get in touch with our team",
  },

  [ServiceSlug.CLOUD_PLATFORM_SERVICES]: {
    slug: ServiceSlug.CLOUD_PLATFORM_SERVICES,
    eyebrow: "Cloud Platform Services",
    headlineBefore: "Build once.\n",
    headlineBlue: "Scale anywhere.",
    lead: "Enterprises need cloud environments that adapt as quickly as the business does. We build and run multi-cloud platforms that are flexible, scalable and ready for modern applications, with governance and automation built in from the start.",
    heroImage: "/media/service-cloud-platform.png",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "Multi-Cloud Hosting",
        description:
          "Build and scale across Azure, AWS and GCP for flexibility and resilience",
      },
      {
        num: "02",
        title: "Automation & Flexibility",
        description:
          "Infrastructure-as-Code (IaC) for consistent, efficient provisioning and faster deployment",
      },
      {
        num: "03",
        title: "Container & Application Hosting",
        description:
          "Managed container services and virtual machines for agile, modern application delivery",
      },
    ],
    ctaHeadlineBefore: "Power Your ",
    ctaHeadlineAccent: "Next Move",
    ctaButtonText: "Talk to our cloud team",
  },

  [ServiceSlug.CLOUD_SECURITY_GOVERNANCE]: {
    slug: ServiceSlug.CLOUD_SECURITY_GOVERNANCE,
    eyebrow: "Cloud Security & Governance",
    headlineBefore: "Security and control, ",
    headlineBlue: "built into every layer.",
    lead: "As workloads move to the cloud, protecting identities, data and compliance becomes a first-order business concern. We secure your cloud estate end to end, with centralized access control, clear governance and continuous threat protection. Leaders get transparency into who can reach what, how data is governed and how risks are being managed.",
    heroImage: "/media/service-cloud-security.png",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "Unified Identity & Access Management",
        description: "Centralized, secure user access through Microsoft Entra ID",
      },
      {
        num: "02",
        title: "Robust Data Governance",
        description:
          "Compliance and transparency using Microsoft Purview and Azure Policy",
      },
      {
        num: "03",
        title: "End-to-End Cloud Security",
        description:
          "Workload protection with Microsoft Defender for Cloud and Microsoft Sentinel",
      },
    ],
    ctaHeadlineBefore: "Power Your ",
    ctaHeadlineAccent: "Next Move",
    ctaButtonText: "Talk to our security team",
  },

  [ServiceSlug.INFRASTRUCTURE_SERVICES]: {
    slug: ServiceSlug.INFRASTRUCTURE_SERVICES,
    eyebrow: "Infrastructure Services",
    headlineBefore: "Performance you can depend on, ",
    headlineBlue: "around the clock.",
    lead: "Some workloads can't afford to slow down or go offline. We design and run infrastructure for enterprises with demanding compute needs and mission-critical applications, whether in the cloud, on-premise or hybrid. Redundancy, performance tuning and specialized acceleration keep systems available and ready for AI-scale workloads.",
    heroImage: "/media/service-infrastructure.png",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "Scalable & Reliable Architecture",
        description:
          "Always-on design with built-in redundancy for 24/7 reliability",
      },
      {
        num: "02",
        title: "Workload-Specific Hardware Optimization",
        description:
          "custom infrastructure with GPU/FPGA acceleration for AI/ML, high-performance computing (HPC) and real-time processing",
      },
      {
        num: "03",
        title: "Dedicated On-Premise Servers",
        description:
          "Enterprise-grade hardware tailored for critical applications and legacy system support",
      },
    ],
    ctaHeadlineBefore: "Power Your ",
    ctaHeadlineAccent: "Next Move",
    ctaButtonText: "Talk to our infrastructure team",
  },

  [ServiceSlug.APPLICATION_ENGINEERING]: {
    slug: ServiceSlug.APPLICATION_ENGINEERING,
    eyebrow: "Application Engineering",
    headlineBefore: "Intelligence built into the ",
    headlineBlue: "systems you run on.",
    lead: "We design intuitive digital experiences, accelerate application development through low-code platforms and embed AI across the software development lifecycle. Our approach brings together usability, speed and engineering excellence to deliver scalable applications that integrate seamlessly with your enterprise ecosystem and evolve with business needs.",
    heroImage: "/media/service-application-engineering.png",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "UI Design & Prototyping",
        description:
          "We translate business requirements into intuitive user interfaces and interactive prototypes that bring digital experiences to life. By combining user-centric",
        showArrow: true,
      },
      {
        num: "02",
        title: "Low-Code Development",
        description:
          "We leverage low-code platforms to build enterprise applications rapidly while maintaining the governance, security and integration standards that enterprise IT demands.",
        showArrow: true,
      },
      {
        num: "03",
        title: "AI-led SDLC",
        description:
          "We embed AI across the software development lifecycle, from requirements and design to coding, testing, security validation, deployment and support.",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Engineering Smarter Solutions for a ",
    ctaHeadlineAccent: "Better Tomorrow",
    ctaButtonText: "Get in touch with our architects",
  },

  [ServiceSlug.ERP_SERVICES]: {
    slug: ServiceSlug.ERP_SERVICES,
    eyebrow: "ERP Services",
    headlineBefore: "From strategy to steady state, one partner for the full ",
    headlineBlue: "ERP journey",
    lead: "Whatever platform you run, our lifecycle services take you from the first strategy conversation to stable, optimized operations. Engage us for a single stage or the complete journey, and we'll minimize disruption, protect your data, and deliver value faster.",
    heroImage: "/media/service-erp-services.png",
    sectionHeadingFirst: "Core",
    sectionHeadingBlue: "Capabilities",
    cards: [
      {
        num: "01",
        title: "ERP Implementation",
        description:
          "Requirements, process mapping, configuration, testing, and deployment of leading ERP platforms.",
      },
      {
        num: "02",
        title: "ERP Customization & Integration",
        description:
          "Tailored workflows and seamless connections to CRM, payroll, and inventory tools.",
      },
      {
        num: "03",
        title: "ERP Migration & Upgrades",
        description:
          "Safe moves from legacy or outdated systems to cloud, on-premise, or hybrid environments.",
      },
      {
        num: "04",
        title: "ERP Consulting & Strategy",
        description:
          "Process reengineering, change management, and guidance that aligns ERP with your business goals.",
      },
      {
        num: "05",
        title: "Managed Support & Optimization",
        description:
          "Performance monitoring, issue resolution, user training, and periodic system audits.",
      },
    ],
    erpPlatformIntro: {
      blueStart: "Emergere",
      darkMid: " brings hands-on expertise",
      rest: " across leading enterprise platforms, from implementation to ongoing support, so your systems integrate with your wider ERP landscape and keep pace as your business grows.",
      partners: [
        { name: "Workday", src: "/media/erp-workday.png" },
        { name: "PeopleSoft", src: "/media/erp-peoplesoft.png" },
        { name: "UKG", src: "/media/erp-ukg.png" },
        { name: "Avature", src: "/media/erp-avature.png" },
      ],
    },
    ctaHeadlineBefore: "Engineering Smarter Solutions for a ",
    ctaHeadlineAccent: "Better Tomorrow",
    ctaButtonText: "Get in touch with our architects",
  },

  [ServiceSlug.TECHNOLOGY_STAFFING]: {
    slug: ServiceSlug.TECHNOLOGY_STAFFING,
    eyebrow: "Technology Staffing",
    headlineBefore: "Powering Your Growth with the Right ",
    headlineBlue: "Tech Talent",
    lead: "We connect businesses with skilled technology professionals for contract, permanent, and project-based needs. With vetted talent, faster hiring, and flexible engagement models, your team can grow without the hassle.",
    heroImage: "/media/service-technology-staffing.png",
    sectionHeadingFirst: "What",
    sectionHeadingBlue: "We Offer",
    cards: [
      {
        num: "01",
        title: "AI and Data Talent",
        description:
          "Machine learning engineers, data engineers, data scientists, and analytics specialists to build, deploy, and run your AI and data initiatives. Whether you are launching",
        showArrow: true,
      },
      {
        num: "02",
        title: "Cloud, DevOps and Security Engineers",
        description:
          "Cloud architects, DevOps engineers, and cybersecurity specialists to modernise your infrastructure, automate deployments, and keep your systems secure",
        showArrow: true,
      },
      {
        num: "03",
        title: "Software Engineering and QA Teams",
        description:
          "Frontend, backend, full-stack, mobile, and test automation professionals, placed individually or as a dedicated team aligned to your product roadmap.",
        showArrow: true,
      },
      {
        num: "04",
        title: "Flexible Hiring Models",
        description:
          "Contract, contract-to-hire, permanent, and remote or offshore engagements, structured around your budget and timeline. Scale up for a project, test talent",
        showArrow: true,
      },
    ],
    ctaHeadlineBefore: "Build the Technology Team Your Next ",
    ctaHeadlineAccent: "Phase Demands",
    ctaButtonText: "Schedule a Consultation",
  },
};

export const ALL_SERVICE_SLUGS = Object.values(ServiceSlug);
