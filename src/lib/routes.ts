export const ROUTES = {
  HOME: "/",
  COMPANY: "/#stats",
  SERVICES: "/#services",
  PRESENCE: "/#presence",
  CULTURE: "/#culture",
  PARTNERS: "/#partners",
  TESTIMONIALS: "/#testimonials",
  SERVICE_DETAIL: (slug: string) => `/services/${slug}`,
} as const;

export const API_ROUTES = {
  HEALTH: "/api/health",
  CONTACT: "/api/contact",
} as const;
