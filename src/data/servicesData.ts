import type { ServiceDetailData } from "@/types/service";

export const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  "data-strategy": {
    slug: "data-strategy",
    badge: "Data Strategy",
    titlePrefix: "Turn your business priorities into a clear",
    titleHighlight: "data roadmap.",
    description:
      "As enterprises generate and depend on increasing volumes of information, having a clear direction for managing, governing and leveraging data is essential. We help enterprises define and execute data strategies that connect business priorities with technology roadmaps, data architecture and governance frameworks.",
    heroImage: "/media/service-data-strategy.png",
    heroVideo: "/media/service-data-strategy.mp4",
    heroImageAlt:
      "3D glowing blue glass panels illustrating a structured enterprise data strategy roadmap",
    valueSectionPrefix: "How We",
    valueSectionSuffix: "Create Value",
    valuePillars: [
      {
        num: "01",
        title: "Vision & Roadmap",
        description:
          "Our Data & AI Roadmaps deliver a clear, prioritised path to business transformation, aligning data investments with strategic objectives. They define high-value opportunities, establish realistic milestones, optimise resource allocation and provide measurable outcomes, enabling organisations to build scalable data foundations and realise sustained business value.",
      },
      {
        num: "02",
        title: "Architecture & Platform Direction",
        description:
          "Our architecture and platform recommendations provide a scalable, secure and future-ready foundation for managing enterprise data. They enable seamless integration, efficient data sharing and optimised cloud investments while ensuring the technology landscape remains flexible for evolving business needs.",
      },
      {
        num: "03",
        title: "Governance & Operating Model",
        description:
          "Our governance and operating model establish a trusted, consistent and compliant data ecosystem across the organisation. They strengthen data ownership, improve data quality, establish clear accountability and empower business and IT teams to make informed decisions through greater data literacy and organisation-wide adoption.",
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
    titlePrefix: "Build the foundation for connected,",
    titleHighlight: "intelligent enterprises.",
    description:
      "As enterprises navigate growing volumes of data across diverse systems, formats and environments, bringing it together in a consistent, accessible and secure manner becomes critical. We design and engineer modern data ecosystems that simplify complexity, strengthen data quality and enable seamless integration across the enterprise. This approach creates scalable, governed foundations that support advanced analytics, AI adoption and evolving business demands.",
    heroImage: "/media/service-data-foundations.png",
    heroVideo: "/media/service-data-foundations.mp4",
    heroImageAlt:
      "3D glowing blue interconnected cubes illustrating scalable enterprise data foundations",
    valueSectionPrefix: "How We",
    valueSectionSuffix: "Create Value",
    valuePillars: [
      {
        num: "01",
        title: "Data Platform\nEngineering",
        description:
          "We design and build modern data platforms, from cloud warehouses to lake house architectures, that handle structured and unstructured data, real-time streams and heavy enterprise workload environments. Each platform is engineered for performance, cost control and growth, so it scales with your business.",
      },
      {
        num: "02",
        title: "Data Integration & Pipelines",
        description:
          "We engineer the pipelines that bring data from ERPs, applications, files and external sources into a single, consistent flow. Reusable, configuration-driven frameworks mean a new source becomes a quick addition and automated loading keeps data fresh without manual effort.",
      },
      {
        num: "03",
        title: "Data Quality & Governance",
        description:
          "We build quality checks, lineage, security and access controls directly into the foundation, along with a shared set of business definitions so every team reads the same figures. This keeps data trusted, compliant and ready for analytics and AI from the day it lands.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Build a data foundation that scales with",
    ctaTitleHighlight: "your business",
    ctaButtonLabel: "Talk to our data engineering team",
  },
  "data-modernization": {
    slug: "data-modernization",
    badge: "Data Modernization",
    titlePrefix: "Transform your legacy environments into",
    titleHighlight: "platforms\nfor future growth.",
    description:
      "As business demands evolve, legacy data environments often struggle to keep pace with the need for agility, scalability and real-time intelligence. Disconnected architectures, rising infrastructure costs and complex migration requirements can limit innovation and slow digital progress. Emergere helps enterprises modernize their data ecosystems through cloud migration, platform transformation and architectural re-engineering.",
    heroImage: "/media/service-data-modernization.png",
    heroVideo: "/media/service-data-modernization.mp4",
    heroImageAlt:
      "3D glowing blue interconnected cubes representing data modernization across analytics, orchestration, and cloud storage",
    valueSectionPrefix: "How We",
    valueSectionSuffix: "Create Value",
    valuePillars: [
      {
        num: "01",
        title: "Modernization Strategy\n& Portfolio Optimization",
        description:
          "We assess your current data estate against business value, cost and risk, to rationalize it into a clear modernization portfolio. Each workload is assigned a disposition, with a sequenced business case and target state, so investment concentrates where it returns the most.",
      },
      {
        num: "02",
        title: "Platform Transformation\n& Re-Architecture",
        description:
          "We move beyond lift-and-shift to re-architect data platforms as cloud-native, scalable and cost-efficient environments. Modern architectures, open standards and automated engineering practices replace rigid legacy designs, improving performance and removing the constraints that limit analytics, real-time use cases and AI.",
      },
      {
        num: "03",
        title: "Migration Assurance\n& Value Realization",
        description:
          "We execute in phased waves with parallel runs, reconciliation and rollback controls, so continuity and data integrity are protected throughout. Cost management and performance tuning continue after cutover, so the savings and capabilities promised in the business case are realized and sustained.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Discover and Unlock the Power of",
    ctaTitleHighlight: "Your Data",
    ctaButtonLabel: "Talk to our data team",
  },
  "data-operations": {
    slug: "data-operations",
    badge: "Data Operations",
    titlePrefix: "Uphold your enterprise",
    titleHighlight: "\ndata reliable",
    description:
      "As data becomes central to everyday business decisions and AI-driven processes, maintaining its quality, availability and reliability is crucial. Emergere enables proactive and streamlined data operations through continuous monitoring, automation, performance optimization and data observability.",
    heroImage: "/media/service-data-operations.png",
    heroVideo: "/media/service-data-operations.mp4",
    heroImageAlt:
      "3D glowing blue hand supporting an ascending analytics bar chart for enterprise data operations",
    valueSectionPrefix: "How We",
    valueSectionSuffix: "Create Value",
    valuePillars: [
      {
        num: "01",
        title: "Observability & Service Assurance",
        description:
          "We monitor pipelines, platforms and data products continuously against defined service levels, with alerting, root-cause analysis and incident response built in. Issues are detected and resolved early, and performance is reported against targets leadership can hold us to.",
      },
      {
        num: "02",
        title: "Quality, Lineage & Control",
        description:
          "We embed automated quality checks, reconciliation, lineage tracking and access controls directly into operational workflows. Every figure can be traced to its source and every change is auditable, which supports compliance and gives users reason to rely on what they see.",
      },
      {
        num: "03",
        title: "Automation & Operational Efficiency",
        description:
          "We automate deployment, testing and recurring tasks through DataOps practices, and continuously tune performance and platform spend. Operations scale with data volumes without scaling headcount, and engineering time moves from firefighting to improvement.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Streamline Your\n",
    ctaTitleHighlight: "Data",
    ctaTitleSuffix: "Ecosystem",
    ctaButtonLabel: "Talk to our team",
  },
  "decision-intelligence": {
    slug: "decision-intelligence",
    badge: "Decision Intelligence",
    titlePrefix: "Put the",
    titleHighlight: "right insight",
    titleSuffix: "in front of every decision-maker.",
    description:
      "Data only creates value when the right person sees the right answer at the moment of decision. We turn trusted data into clear, governed insight that leaders and teams can act on, through a dashboard, a question asked in plain language or analytics built into the applications they already use.",
    heroImage: "/media/service-decision-intelligence.png",
    heroVideo: "/media/service-decision-intelligence.mp4",
    heroImageAlt:
      "3D glowing blue glass tiles connecting analytics, targets, and decision intelligence",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Executive\nReporting",
        description:
          "We define the metrics that reflect how your business measures success and build role-based dashboards and reports around the decisions each audience must make, from the leadership summary to operational detail. Governed definitions replace competing versions of the same number, and scheduled, secure delivery means reporting arrives dependably as the business grows.",
      },
      {
        num: "02",
        title: "Self-Service & Conversational Analytics",
        description:
          "We give business users the freedom to explore data, build their own views and ask questions in plain language, inside certified data models and role-based access. The central reporting backlog shrinks, and the numbers stay consistent because everyone draws from the same governed source.",
      },
      {
        num: "03",
        title: "Embedded\nAnalytics",
        description:
          "We build analytics directly into the applications, portals and workflows where decisions are made, for employees, customers and partners alike. Each audience sees only its own data, performance holds up as usage grows.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Turn every business insight into \nyour",
    ctaTitleHighlight: "next strategic move.",
    ctaButtonLabel: "Talk to our analytics team",
  },
  "data-science": {
    slug: "data-science",
    badge: "Data Science",
    titlePrefix: "Put the science behind your data to work for",
    titleHighlight: "better business decisions.",
    description:
      "Move beyond understanding what has happened to anticipating what comes next and making informed decisions with confidence. We leverage statistical modelling, predictive analytics and machine learning to uncover patterns, forecast business outcomes and identify opportunities across demand, risk and behaviour.",
    heroImage: "/media/service-data-science.png",
    heroVideo: "/media/service-data-science.mp4",
    heroImageAlt:
      "3D glowing blue database cylinder surrounded by predictive analytics charts and models",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Predictive\nModeling",
        description:
          "We build forecasting and risk models on your trusted data to anticipate demand, customer behavior, performance and emerging issues. Predictions come with the context leaders need to act on them, so planning sharpens, surprises shrink and early warning replaces after-the-fact explanation.",
      },
      {
        num: "02",
        title: "Optimization & Recommendation",
        description:
          "We go beyond prediction to prescribe action, using segmentation, recommendation and optimization models that point to the best offer, allocation or course of action. The result is revenue that grows through better targeting, resources that go where they return the most, and decisions that improve with every cycle.",
      },
      {
        num: "03",
        title: "Model\nOperations",
        description:
          "We take models from prototype to production, with monitoring, retraining and governance built in so accuracy holds as conditions change. Every model is tracked, explainable and tied to the business outcome it serves, which keeps trust high and the value sustainable.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Turn your data into predictive insights",
    ctaTitleHighlight: "that shape the future.",
    ctaButtonLabel: "Get in touch with our data scientists",
  },
  "gen-ai": {
    slug: "gen-ai",
    badge: "Gen AI",
    titlePrefix: "Beyond Conversational AI\nTowards",
    titleHighlight: "Intelligent Enterprise Systems",
    description:
      "Enterprise AI is evolving beyond conversational tools into intelligent systems capable of interpreting information, reasoning across enterprise data and executing actions across business workflows. We build generative and agentic AI that works alongside your teams: grounded in your own governed data, able to handle text, images and structured records together, and held to your standards for security and accountability.",
    heroImage: "/media/service-gen-ai.png",
    heroVideo: "/media/service-gen-ai.mp4",
    heroImageAlt: "Generative AI & Agentic Systems Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Agentic AI & Orchestration",
        description:
          "We design AI agents that plan multi-step tasks, use your enterprise systems and tools, and carry work through to completion, with coordinated agents handling larger workflows end to end. Each agent operates inside defined permissions with human approval at critical steps, so autonomy expands as trust is earned.",
      },
      {
        num: "02",
        title: "Multimodal Knowledge Intelligence",
        description:
          "We build assistants grounded in your governed enterprise knowledge, drawing on documents, tables, images and structured data together. Every answer is traceable to its sources, so teams find information faster, rely less on specialists for routine questions and can verify what they are told.",
      },
      {
        num: "03",
        title: "Domain-Specific & Governed AI",
        description:
          "We tailor models and architectures to your domain and your data, choosing the effective model for each task to improve accuracy and control cost, including private deployments where data must stay in your environment. Continuous evaluation, guardrails, access controls and usage monitoring keep every output accurate, secure and auditable.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Reimagine what's possible with \nthe power of",
    ctaTitleHighlight: "generative AI.",
    ctaButtonLabel: "Get in touch with our team",
  },
  "cloud-platform-services": {
    slug: "cloud-platform-services",
    badge: "Cloud Platform Services",
    titlePrefix: "Build once.",
    titleHighlight: "\nScale anywhere.",
    description:
      "Enterprises need cloud environments that adapt as quickly as the business does. We build and run multi-cloud platforms that are flexible, scalable and ready for modern applications, with governance and automation built in from the start.",
    heroImage: "/media/service-cloud-platform.png",
    heroVideo: "/media/service-cloud-platform-services.mp4",
    heroImageAlt: "Multi-Cloud Platform Architecture Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Multi-Cloud\nHosting",
        description:
          "Build and scale across Azure, AWS and GCP for flexibility and resilience.",
      },
      {
        num: "02",
        title: "Automation & Flexibility",
        description:
          "Infrastructure-as-Code (IaC) for consistent, efficient provisioning and faster deployment.",
      },
      {
        num: "03",
        title: "Container & Application\nHosting",
        description:
          "Managed container services and virtual machines for agile, modern application delivery.",
      },
      {
        num: "04",
        title: "Seamless Hybrid Integration",
        description:
          "On-premise infrastructure connected to public cloud as one unified environment.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Ready to build a cloud environment\nthat grows with",
    ctaTitleHighlight: "your business?",
    ctaButtonLabel: "Talk to our cloud team",
  },
  "cloud-security-governance": {
    slug: "cloud-security-governance",
    badge: "Cloud Security & Governance",
    titlePrefix: "Security and control,",
    titleHighlight: "\nbuilt into every layer.",
    description:
      "As workloads move to the cloud, protecting identities, data and compliance becomes a first-order business concern. We secure your cloud estate end to end, with centralized access control, clear governance and continuous threat protection. Leaders get transparency into who can reach what, how data is governed and how risks are being managed.",
    heroImage: "/media/service-cloud-security.png",
    heroVideo: "/media/service-cloud-security-governance.mp4",
    heroImageAlt: "Cloud Security & Zero-Trust Governance Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Unified Identity & Access Management",
        description:
          "Centralized, secure user access through Microsoft Entra ID.",
      },
      {
        num: "02",
        title: "Robust Data\nGovernance",
        description:
          "Compliance and transparency using Microsoft Purview and Azure Policy.",
      },
      {
        num: "03",
        title: "End-to-End Cloud\nSecurity",
        description:
          "Workload protection with Microsoft Defender for Cloud and Microsoft Sentinel.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Ready to make your cloud environment more secure \nand",
    ctaTitleHighlight: "controlled?",
    ctaButtonLabel: "Talk to our security team",
  },
  "infrastructure-services": {
    slug: "infrastructure-services",
    badge: "Infrastructure Services",
    titlePrefix: "Performance you can depend on,",
    titleHighlight: "around the clock.",
    description:
      "Some workloads can't afford to slow down or go offline. We design and run infrastructure for enterprises with demanding compute needs and mission-critical applications, whether in the cloud, on-premise or hybrid. Redundancy, performance tuning and specialized acceleration keep systems available and ready for AI-scale workloads.",
    heroImage: "/media/service-infrastructure.png",
    heroVideo: "/media/service-infrastructure-services.mp4",
    heroImageAlt: "Enterprise Infrastructure & Server Architecture Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "Scalable & Reliable\nArchitecture",
        description:
          "Always-on design with built-in redundancy for 24/7 reliability.",
      },
      {
        num: "02",
        title: "Workload-Specific Hardware Optimization",
        description:
          "Custom infrastructure with GPU/FPGA acceleration for AI/ML, high-performance computing (HPC) and real-time processing.",
      },
      {
        num: "03",
        title: "Dedicated On-Premise Servers",
        description:
          "Enterprise-grade hardware tailored for critical applications and legacy system support.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Ready to power critical workloads\nwith reliable",
    ctaTitleHighlight: "infrastructure?",
    ctaButtonLabel: "Talk to our infra team",
  },
  "application-engineering": {
    slug: "application-engineering",
    badge: "Application Engineering",
    titlePrefix: "Intelligence built into the",
    titleHighlight: "systems you run on.",
    description:
      "We design intuitive digital experiences, accelerate application development through low-code platforms and embed AI across the software development lifecycle. Our approach brings together usability, speed and engineering excellence to deliver scalable applications that integrate seamlessly with your enterprise ecosystem and evolve with business needs.",
    heroImage: "/media/service-application-engineering.png",
    heroVideo: "/media/service-application-engineering.mp4",
    heroImageAlt: "Application Engineering & Modern Software Systems Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "UI Design & Prototyping",
        description:
          "We translate business requirements into intuitive user interfaces and interactive prototypes that bring digital experiences to life. By combining user-centric design, functional prototyping and usability validation, we help organisations visualise solutions, refine workflows and validate concepts before development begins.",
      },
      {
        num: "02",
        title: "Low-Code\nDevelopment",
        description:
          "We leverage low-code platforms to build enterprise applications rapidly while maintaining the governance, security and integration standards that enterprise IT demands. Organisations gain the agility to address evolving operational needs, streamline workflows and accelerate application delivery.",
      },
      {
        num: "03",
        title: "AI-led SDLC",
        description:
          "We embed AI across the software development lifecycle, from requirements and design to coding, testing, security validation, deployment and support. Human oversight and governance remain integral, ensuring AI-driven efficiency is balanced with reliability, security and control.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Engineering Smarter Solutions\nfor a",
    ctaTitleHighlight: "Better Tomorrow",
    ctaButtonLabel: "Get in touch with our architects",
  },
  "erp-services": {
    slug: "erp-services",
    badge: "ERP Services",
    titlePrefix: "From strategy to steady\nstate, one partner for the\nfull",
    titleHighlight: "ERP journey",
    description:
      "Whichever platform you run, our lifecycle services take you from the first strategy conversation to stable, optimized operations. Engage us for a single stage or the complete journey, and we'll minimize disruption, protect your data, and deliver value faster.",
    heroImage: "/media/service-erp-services.png",
    heroVideo: "/media/service-erp-services.mp4",
    heroImageAlt: "Enterprise Resource Planning Systems Visualization",
    valueSectionPrefix: "Core",
    valueSectionSuffix: "Capabilities",
    valuePillars: [
      {
        num: "01",
        title: "ERP\nImplementation",
        description:
          "Requirements, process mapping, configuration, testing, and deployment of leading ERP platforms.",
      },
      {
        num: "02",
        title: "ERP Customization\n& Integration",
        description:
          "Tailored workflows and seamless connections to CRM, payroll, and inventory tools.",
      },
      {
        num: "03",
        title: "ERP Migration\n& Upgrades",
        description:
          "Safe moves from legacy or outdated systems to cloud, on-premise, or hybrid environments.",
      },
      {
        num: "04",
        title: "ERP Managed\nServices",
        description:
          "Performance monitoring, issue resolution, user training, and periodic system audits.",
      },
      {
        num: "05",
        title: "ERP Consulting & Strategy",
        description:
          "Process reengineering, change management, and guidance that aligns ERP with your business goals.",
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
    ctaTitlePrefix: "Let's make your enterprise systems\nwork smarter,",
    ctaTitleHighlight: "together.",
    ctaButtonLabel: "Talk to an ERP Specialist",
  },
  "technology-staffing": {
    slug: "technology-staffing",
    badge: "Technology Staffing",
    titlePrefix: "Powering Your Growth with\nthe Right",
    titleHighlight: "Tech Talent",
    description:
      "We connect businesses with skilled technology professionals for contract, permanent, and project-based needs. With vetted talent, faster hiring, and flexible engagement models, your team can grow without the hassle.",
    heroImage: "/media/service-technology-staffing.png",
    heroVideo: "/media/service-technology-staffing.mp4",
    heroImageAlt: "Technology Staffing & Engineering Teams Visualization",
    valueSectionPrefix: "What",
    valueSectionSuffix: "We Offer",
    valuePillars: [
      {
        num: "01",
        title: "AI and Data\nTalent",
        description:
          "Machine learning engineers, data engineers, data scientists, and analytics specialists to build, deploy, and run your AI and data initiatives. Whether you are launching a first use case or scaling an existing platform, we match you with people who have hands-on delivery experience.",
      },
      {
        num: "02",
        title: "Cloud, DevOps and Security Engineers",
        description:
          "Cloud architects, DevOps engineers, and cybersecurity specialists to modernise your infrastructure, automate deployments, and keep your systems secure and compliant. Ideal for migration projects, platform builds, and ongoing operations.",
      },
      {
        num: "03",
        title: "Software Engineering\nand QA Teams",
        description:
          "Frontend, backend, full-stack, mobile, and test automation professionals, placed individually or as a dedicated team aligned to your product roadmap. You get the capacity to ship faster without the overhead of a long hiring cycle.",
      },
      {
        num: "04",
        title: "Flexible Hiring\nModels",
        description:
          "Contract, contract-to-hire, permanent, and remote or offshore engagements, structured around your budget and timeline. Scale up for a project, test talent on the job before converting, or build a distributed team that keeps costs efficient.",
      },
    ],
    ctaEyebrow: "let's build what's next",
    ctaTitlePrefix: "Build the Technology Team\nYour Next",
    ctaTitleHighlight: "Phase",
    ctaTitleSuffix: "Demands",
    ctaButtonLabel: "Schedule a Consultation",
  },
};

export function getServiceBySlug(slug: string): ServiceDetailData | null {
  return SERVICE_DETAILS[slug] ?? null;
}

export function getAllServiceSlugs(): string[] {
  return Object.keys(SERVICE_DETAILS);
}
