export interface CareersHeroContent {
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaLabel: string;
  heroImage: string;
  heroImageAlt: string;
}

export interface CultureCardItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface JobOpening {
  id: string;
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Contract-to-hire";
  experience: string;
  postedOn: string;
  category: "AI & Data" | "Cloud & Security" | "Engineering & QA";
  summary: string;
  responsibilities: string[];
  skills: string[];
}

export const CAREERS_HERO: CareersHeroContent = {
  badge: "Careers",
  titlePrefix: "Come build something that’s",
  titleHighlight: "yours.",
  description:
    "At Emergere, your work is seen, your ideas are heard, and your growth is personal. Join us to solve real data,\nAI, and engineering problems for clients across industries.",
  ctaLabel: "See open roles",
  heroImage: "/media/careers-hero-team.png",
  heroImageAlt: "Emergere Technologies team",
};

export const CULTURE_CARDS: CultureCardItem[] = [
  {
    title: "Real work, early",
    description:
      "Turn what you know into real-world impact, with experienced teammates by your side.",
    image: "/media/careers-real-work.png",
    alt: "Team collaboration and knowledge sharing session",
  },
  {
    title: "A voice that carries",
    description:
      "Leaders are an easy conversation away, so good\nideas move fast.",
    image: "/media/careers-voice-carries.png",
    alt: "Leadership conversation with Emergere team",
  },
  {
    title: "Grow your way",
    description:
      "Go deep in one craft or stretch across data, cloud,\nAI, and delivery.",
    image: "/media/careers-grow-way.png",
    alt: "Engineering workspace at Emergere",
  },
  {
    title: "Room to breathe",
    description: "We respect your life outside work.",
    image: "/media/careers-room-breathe.jpg",
    alt: "Emergere team sports and community event",
  },
];

export const ROLE_CATEGORIES = [
  "All roles",
  "AI & Data",
  "Cloud & Security",
  "Engineering & QA",
] as const;

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "ml-engineer",
    title: "Machine Learning Engineer",
    location: "Coimbatore",
    type: "Full-time",
    experience: "4–7 yrs",
    postedOn: "19/11/2026",
    category: "AI & Data",
    summary:
      "Design, train, and productionize enterprise machine learning and generative AI workflows with robust MLOps monitoring.",
    responsibilities: [
      "Build scalable training, evaluation, and inference pipelines in Python.",
      "Collaborate with data engineers and domain experts on feature stores and RAG/agentic workflows.",
      "Monitor model drift, latency, and governance compliance in production.",
    ],
    skills: ["Python", "PyTorch / scikit-learn", "MLOps", "Azure / AWS", "LLMs"],
  },
  {
    id: "data-engineer",
    title: "Data Engineer",
    location: "Plano, TX",
    type: "Contract",
    experience: "3–6 yrs",
    postedOn: "19/11/2026",
    category: "AI & Data",
    summary:
      "Architect reliable batch and streaming data pipelines on modern cloud lakehouse platforms.",
    responsibilities: [
      "Design ingestion and transformation workflows using Spark, dbt, and SQL.",
      "Implement automated data quality validation, lineage, and SLA observability.",
      "Partner with analytics teams to deliver governed enterprise datasets.",
    ],
    skills: ["SQL", "PySpark", "Snowflake / Databricks", "dbt", "Azure Data Factory"],
  },
  {
    id: "cloud-architect",
    title: "Cloud Architect",
    location: "Dubai",
    type: "Full-time",
    experience: "8+ yrs",
    postedOn: "19/11/2026",
    category: "Cloud & Security",
    summary:
      "Lead multi-cloud platform architecture, zero-trust governance, and enterprise cloud migrations across Azure, AWS, and GCP.",
    responsibilities: [
      "Define landing zones, Infrastructure-as-Code standards, and FinOps guardrails.",
      "Guide enterprise modernization and hybrid cloud connectivity.",
      "Advise client stakeholders on security, resilience, and compliance.",
    ],
    skills: ["Azure", "AWS", "Terraform", "Kubernetes", "Zero-Trust Security"],
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    location: "Remote",
    type: "Contract",
    experience: "4–6 yrs",
    postedOn: "19/11/2026",
    category: "Cloud & Security",
    summary:
      "Automate CI/CD delivery, containerized deployments, and infrastructure observability for high-availability platforms.",
    responsibilities: [
      "Build and maintain GitHub Actions / Azure DevOps CI/CD pipelines.",
      "Manage Kubernetes clusters, secrets, and automated infrastructure provisioning.",
      "Drive reliability engineering, alerting, and incident automation.",
    ],
    skills: ["Terraform", "Docker", "Kubernetes", "CI/CD", "Prometheus / Grafana"],
  },
  {
    id: "fullstack-dev",
    title: "Full-Stack Developer",
    location: "Coimbatore",
    type: "Full-time",
    experience: "3–6 yrs",
    postedOn: "19/11/2026",
    category: "Engineering & QA",
    summary:
      "Build responsive, enterprise-grade web applications and APIs with Next.js, TypeScript, and modern cloud backends.",
    responsibilities: [
      "Develop clean, accessible frontend interfaces using React, Next.js, and SCSS/TypeScript.",
      "Design RESTful and real-time backend services integrated with enterprise data stores.",
      "Collaborate with UX designers and QA engineers to ship high-quality releases.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Node.js / FastAPI", "PostgreSQL"],
  },
  {
    id: "test-automation",
    title: "Test Automation Engineer",
    location: "Remote",
    type: "Contract-to-hire",
    experience: "3–5 yrs",
    postedOn: "19/11/2026",
    category: "Engineering & QA",
    summary:
      "Design end-to-end automated test suites across web applications, APIs, and data pipelines.",
    responsibilities: [
      "Build maintainable E2E and API automation frameworks with Playwright / Cypress.",
      "Integrate regression suites into CI/CD pipelines for every release.",
      "Partner with engineering teams on performance and quality benchmarks.",
    ],
    skills: ["Playwright", "TypeScript", "API Testing", "CI/CD", "Data QA"],
  },
];
