export const ROUTES = {
  HOME: "/",
  COMPANY: "/about",
  SERVICES: "/#services",
  PRESENCE: "/#presence",
  CULTURE: "/careers",
  CAREERS: "/careers",
  CONTACT: "/contact",
  PARTNERS: "/#partners",
  TESTIMONIALS: "/#testimonials",
  SERVICE_DETAIL: (slug: string) => `/services/${slug}`,
  INDUSTRY_DETAIL: (slug: string) => `/industries/${slug}`,
  INSIGHTS_DETAIL: (slug: string) => `/insights/${slug}`,
  INSIGHT_ARTICLE: (categorySlug: string, articleSlug: string) =>
    `/insights/${categorySlug}/${articleSlug}`,
  PRIVACY_POLICY: "/privacy-policy",
} as const;

export const API_ROUTES = {
  HEALTH: "/api/health",
  CONTACT: "/api/contact",
  JOBS: "/api/jobs",
  CAREERS_APPLY: "/api/careers/apply",
  COOKIE_CONSENT: "/api/cookies/consent",
} as const;
