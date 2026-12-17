export interface ServiceItem {
  num: string;
  title: string;
  icon: "database" | "analytics" | "cloud" | "code" | "erp" | "staffing";
  wide?: boolean;
  href: string;
}

export interface OfficeLocation {
  k: string;
  code: string;
  tag: string;
  city: string;
  cn: string;
  x: number;
  y: number;
  tz: string;
  addr: string;
  q: string;
}

export interface TestimonialItem {
  quote: string;
  role: string;
  department: string;
  company: string;
  icon: "supply" | "enterprise" | "healthcare";
  tilt: "left" | "center" | "right";
}

export const NAV_SERVICES = [
  "Data & Intelligence Engineering",
  "Advanced Analytics",
  "Cloud & Managed Services",
  "Application Engineering",
  "Enterprise Resource Planning (ERP)",
  "Technology Staffing",
];

export interface MegaMenuCategory {
  title: string;
  href?: string;
  items: { title: string; href?: string }[];
}

export const SERVICES_MEGA_MENU: MegaMenuCategory[] = [
  {
    title: "Data & Intelligence Engineering",
    items: [
      { title: "Data Strategy", href: "/services/data-strategy" },
      { title: "Data Foundations", href: "/services/data-foundations" },
      { title: "Data Modernization", href: "/services/data-modernization" },
      { title: "Data Operations", href: "/services/data-operations" },
    ],
  },
  {
    title: "Advanced Analytics",
    items: [
      { title: "Decision Intelligence", href: "/services/decision-intelligence" },
      { title: "Data Science", href: "/services/data-science" },
      { title: "Generative AI (Gen AI)", href: "/services/gen-ai" },
    ],
  },
  {
    title: "Cloud & Managed Services",
    items: [
      { title: "Cloud Platform Services", href: "/services/cloud-platform-services" },
      { title: "Cloud Security & Governance", href: "/services/cloud-security-governance" },
      { title: "Infrastructure Services", href: "/services/infrastructure-services" },
    ],
  },
  {
    title: "AI Assurance",
    items: [
      {
        title: "AI Testing & Evaluation",
        href: "https://www.fusefy.ai/ai-services/testing-eval/",
      },
      {
        title: "AI Governance & Compliance",
        href: "https://www.fusefy.ai/ai-services/governance-compliance/",
      },
      {
        title: "AI Risk Management",
        href: "https://www.fusefy.ai/ai-services/risk-management/",
      },
    ],
  },
  {
    title: "Application Engineering",
    href: "/services/application-engineering",
    items: [],
  },
  {
    title: "Enterprise Resource Planning (ERP)",
    href: "/services/erp-services",
    items: [],
  },
  {
    title: "Technology Staffing",
    href: "/services/technology-staffing",
    items: [],
  },
];

export const NAV_INDUSTRIES = [
  "Healthcare",
  "Financial Services",
  "Manufacturing",
  "Retail",
  "Technology",
];

export const FOOTER_INDUSTRIES = [
  { label: "Supply Chain", href: "/industries/supply-chain" },
  { label: "Retail", href: "/industries/retail" },
  { label: "Healthcare", href: "/industries/healthcare" },
  { label: "Banking & Financial Services", href: "/industries/banking-financial-services" },
  { label: "Telecom & Media", href: "/industries/telecom-media" },
  { label: "Manufacturing", href: "/industries/manufacturing" },
];

export const INDUSTRIES_MEGA_MENU: MegaMenuCategory[] = [
  {
    title: "Supply Chain",
    href: "/industries/supply-chain",
    items: [],
  },
  {
    title: "Retail",
    href: "/industries/retail",
    items: [],
  },
  {
    title: "Healthcare",
    href: "/industries/healthcare",
    items: [],
  },
  {
    title: "Banking & Financial Services",
    href: "/industries/banking-financial-services",
    items: [],
  },
  {
    title: "Telecom & Media",
    href: "/industries/telecom-media",
    items: [],
  },
  {
    title: "Manufacturing",
    href: "/industries/manufacturing",
    items: [],
  },
];

export const INSIGHTS_MEGA_MENU: MegaMenuCategory[] = [
  {
    title: "Case Study",
    href: "/insights/case-study",
    items: [],
  },
  {
    title: "Blogs",
    href: "/insights/blogs",
    items: [],
  },
  {
    title: "White Paper",
    href: "/insights/white-paper",
    items: [],
  },
  {
    title: "News Letter",
    href: "/insights/newsletter",
    items: [],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    num: "01",
    title: "Data & Intelligence Engineering",
    icon: "database",
    wide: true,
    href: "/services/data-strategy",
  },
  {
    num: "02",
    title: "Advanced Analytics",
    icon: "analytics",
    href: "/services/decision-intelligence",
  },
  {
    num: "03",
    title: "Cloud & Managed Services",
    icon: "cloud",
    href: "/services/cloud-platform-services",
  },
  {
    num: "04",
    title: "Application Engineering",
    icon: "code",
    href: "/services/application-engineering",
  },
  {
    num: "05",
    title: "Enterprise Resource Planning (ERP)",
    icon: "erp",
    href: "/services/erp-services",
  },
  {
    num: "06",
    title: "Technology Staffing",
    icon: "staffing",
    wide: true,
    href: "/services/technology-staffing",
  },
];

export const PRESENCE_LOCATIONS: OfficeLocation[] = [
  {
    k: "USA",
    code: "US",
    tag: "Corporate Office",
    city: "Texas",
    cn: ", USA",
    x: 29,
    y: 28,
    tz: "America/Chicago",
    addr: "8105 Rasor Blvd, Suite 60,\nPlano, Texas 75024",
    q: "8105 Rasor Blvd Suite 60 Plano Texas 75024",
  },
  {
    k: "India",
    code: "IN",
    tag: "Office",
    city: "Coimbatore",
    cn: ", India",
    x: 101,
    y: 38,
    tz: "Asia/Kolkata",
    addr: "42, Sri Balasubramania Nagar,\nPeelamedu, Coimbatore - 641 004",
    q: "42 Sri Balasubramania Nagar Peelamedu Coimbatore 641004",
  },
  {
    k: "Canada",
    code: "CA",
    tag: "Office",
    city: "Canada",
    cn: "",
    x: 37,
    y: 22,
    tz: "America/Toronto",
    addr: "",
    q: "",
  },
  {
    k: "UAE",
    code: "AE",
    tag: "Office",
    city: "Dubai",
    cn: ", UAE",
    x: 92,
    y: 31,
    tz: "Asia/Dubai",
    addr: "PO Box Number 32846, F009,\nRas Al Khor Avenue, Dubai",
    q: "Ras Al Khor Avenue Dubai",
  },
];

export const GPTW_BADGES = [
  { date: "DEC 2023 - DEC 2024", src: "/media/gptw-badge-1.png", latest: false },
  { date: "JAN 2026 - JAN 2027", src: "/media/gptw-badge-2.png", latest: true },
  { date: "DEC 2024 - DEC 2025", src: "/media/gptw-badge-3.png", latest: false },
];

export const GPTW_GALLERY_PHOTOS = [
  { src: "/media/gptw-diwali-celebration.png", alt: "Emergere Diwali Celebration" },
  { src: "/media/gptw-womens-day.png", alt: "Emergere Women's Day Celebration" },
  { src: "/media/gptw-cricket-league.png", alt: "Emergere Cricket League" },
  { src: "/media/gptw-team-hike.png", alt: "Emergere Team Hike" },
  { src: "/media/gptw-team-games.png", alt: "Emergere Team Games & Recreation" },
  { src: "/media/gptw-team-discussion.png", alt: "Emergere Team Collaboration" },
  { src: "/media/gptw-badminton-match.png", alt: "Emergere Badminton Tournament" },
  { src: "/media/gptw-tech-conference.png", alt: "Emergere Tech Conference" },
  { src: "/media/gptw-carrom-break.png", alt: "Emergere Carrom & Break Time" },
  { src: "/media/gptw-fun-friday.png", alt: "Emergere Fun Friday Games" },
];

export const PARTNERS = [
  { name: "Snowflake", src: "/media/partner-snowflake.svg" },
  { name: "Databricks", src: "/media/partner-databricks.svg" },
  { name: "MongoDB", src: "/media/partner-mongodb.svg" },
  { name: "Matillion", src: "/media/partner-matillion.svg" },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Emergere built a seamless ingestion pipeline that cut our data availability time from days to hours and it’s been a game-changer for decision-making.",
    role: "Senior Director",
    department: "Enterprise Data & Analytics",
    company: "US based Supply Chain industry",
    icon: "supply",
    tilt: "left",
  },
  {
    quote:
      "Their proof-of-concept models not only validated our ideas quickly but also uncovered opportunities we hadn’t even considered.",
    role: "SVP",
    department: "Data Science & Engineering",
    company: "A Fortune 500 company",
    icon: "enterprise",
    tilt: "center",
  },
  {
    quote:
      "With Emergere’s data quality framework, our analytics went from ‘good enough’ to consistently reliable which turned out be a huge win for the business.",
    role: "CTO",
    department: "",
    company: "US Healthcare Company",
    icon: "healthcare",
    tilt: "right",
  },
  {
    quote:
      "From development to ongoing support, Emergere delivered a rock-solid application that runs flawlessly and scales with our needs.",
    role: "Software engineering leader",
    department: "",
    company: "US Retail Enterprise",
    icon: "enterprise",
    tilt: "left",
  },
  {
    quote:
      "Our data insights being instant and actionable now, Emergere's solution has transformed how we monitor and optimize our logistics operations for our entire supply chain.",
    role: "CIO",
    department: "",
    company: "US Logistics Industry",
    icon: "supply",
    tilt: "center",
  },
  {
    quote:
      "Every specialist you placed was a true force-multiplier, lifting our capabilities from day one and helping us achieve milestones ahead of schedule",
    role: "People Strategist",
    department: "",
    company: "US based Fintech",
    icon: "enterprise",
    tilt: "right",
  },
];

export const FOOTER_OFFICES = [
  {
    flag: "US",
    title: "US (Corporate Office)",
    address: "8105 Rasor Blvd, Suite 60,Plano, Texas 75024",
    query: "8105 Rasor Blvd Suite 60 Plano Texas 75024",
  },
  {
    flag: "AE",
    title: "Dubai",
    address: "PO Box Number 32846, F009,\nRas Al Khor Avenue, Dubai",
    query: "Ras Al Khor Avenue Dubai",
  },
  {
    flag: "IN",
    title: "India",
    address: "42, Sri Balasubramania Nagar Peelamedu, Coimbatore - 641 004",
    query: "42 Sri Balasubramania Nagar Peelamedu Coimbatore 641004",
  },
];
