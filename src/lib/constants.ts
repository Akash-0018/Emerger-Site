export const SITE_META = {
  TITLE: "Emergere Technologies | You Envision, We Engineer to Elevate.",
  DESCRIPTION:
    "Intelligence is the New Operating Advantage. We help you build it deliberately across Data, AI, Analytics, Cloud, ERP and Digital Modernization.",
  LINKEDIN_URL: "https://www.linkedin.com/company/emergere-technologies",
} as const;

export const ANIMATION_TIMING = {
  DWELL_MS: 5000,
  CURSOR_TOUR_MS: 2600,
  LIVE_WALK_MS: 2200,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const FORM_LIMITS = {
  NAME_MAX: 120,
  EMAIL_MAX: 254,
  PHONE_MAX: 40,
  SERVICE_MAX: 120,
  JOB_TITLE_MAX: 200,
  MESSAGE_MAX: 4000,
} as const;

export const RESUME_UPLOAD = {
  MAX_BYTES: 10 * 1024 * 1024, // 10 MB
  ALLOWED_MIME_TYPES: new Set<string>([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]),
  ALLOWED_EXTENSIONS: /\.(pdf|doc|docx)$/i,
} as const;
