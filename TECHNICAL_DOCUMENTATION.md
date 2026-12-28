# Emergere Technologies Website — Technical Documentation

Developer guide covering the technology stack, architecture, folder structure, routing, CMS/API integrations, styling conventions, and extension workflows for the Emergere corporate website.

---

## 1. Technology Stack

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| Framework | **Next.js (App Router)** | `^15.1.0` |
| UI Library | **React** | `^19.0.0` |
| Language | **TypeScript** (`strict: true`) | `^5.7.2` |
| Styling | **SCSS Modules** (`*.module.scss`) + **Sass** | `^1.108.2` (tokens in `src/styles/_variables.scss`, mixins in `_mixins.scss`) |
| Icons | **Lucide React** | `^0.468.0` |
| HTTP Client | **Axios** | `^1.22.0` (`src/services/apiClient.ts`) |
| CMS | **Sanity** (`@sanity/client`, `@portabletext/react`) | `^8.18.0` / `^8.0.2` (`src/services/sanityClient.ts`) |
| Linting | **ESLint** (`eslint-config-next`) | `^9.39.5` / `^15.5.29` |

---

## 2. Local Development & Quality Gate

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:3000)
npm run dev

# 3. Run TypeScript & ESLint checks (required before committing)
npm run check:errors

# 4. Run production build (stop any running dev server first)
npm run build
```

### Environment Variables (`.env.local`)
Keep secrets and upstream backend URLs server-side only (never prefix secrets with `NEXT_PUBLIC_`):
- Sanity CMS configuration (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, etc.) read by `src/services/sanityClient.ts`.
- Upstream contact / careers API credentials consumed exclusively inside `src/app/api/**` route handlers.

---

## 3. Folder Structure

```text
src/
├── app/                            # Next.js App Router (thin route entrypoints + API handlers)
│   ├── layout.tsx                  # Root HTML shell, fonts, metadata, globals.scss
│   ├── AppLayout.tsx               # Shared page wrapper
│   ├── page.tsx                    # Home ("/")
│   ├── about/page.tsx              # About Us ("/about")
│   ├── careers/page.tsx            # Careers ("/careers")
│   ├── contact/page.tsx            # Get in Touch ("/contact")
│   ├── privacy-policy/page.tsx     # Privacy Policy ("/privacy-policy")
│   ├── services/[slug]/page.tsx    # Dynamic Service pages ("/services/<slug>")
│   ├── industries/[slug]/page.tsx  # Dynamic Industry pages ("/industries/<slug>")
│   ├── insights/[slug]/page.tsx    # Insights listings ("/insights/case-study", "blogs", "white-paper", "newsletter")
│   ├── insights/[slug]/[article]/page.tsx # Dynamic Insight article detail
│   └── api/
│       ├── health/route.ts         # GET /api/health
│       ├── contact/route.ts        # POST /api/contact
│       ├── jobs/route.ts           # GET /api/jobs
│       └── careers/apply/route.ts  # POST /api/careers/apply
├── components/
│   ├── layout/                     # Navbar.tsx, Footer.tsx (+ *.module.scss)
│   ├── common/                     # Shared UI across 2+ features (BottomCtaBanner, ContactModal, InteractiveOrbitStage)
│   ├── home/                       # HeroSection, StatsBento, ServicesBento, ClientImpactSection, GptwArcGallery, PresenceMap, PartnerEcosystem, ClientLogosStrip
│   ├── about/                      # AboutClient
│   ├── services/                   # ServiceDetailClient, ServiceProofSection
│   ├── industries/                 # IndustryDetailClient
│   ├── insights/                   # InsightDetailClient, InsightArticleClient, InsightPortableText, InsightExploreMore
│   ├── careers/                    # CareersClient, ApplicationModal
│   ├── contact/                    # ContactClient, ContactGlobe
│   └── legal/                      # PrivacyPolicyClient
├── data/                           # Static structured content (siteData, servicesData, industriesData, insightsData, aboutData, careersData, contactData, privacyData)
├── hooks/                          # Custom hooks (useReveal, useStickyHorizontalRail, useStickyVerticalList)
├── lib/                            # routes.ts (ROUTES, API_ROUTES), constants.ts (SITE_META, ANIMATION_TIMING)
├── services/                       # Typed API & CMS clients (apiClient, sanityClient, contact.service, careers.service, insights.service)
├── styles/                         # _variables.scss, _mixins.scss, globals.scss
├── types/                          # Shared TypeScript interfaces & enums (enums.ts, service.ts, industry.ts, insight.ts, careers.ts, scss.d.ts)
└── utils/                          # Pure helper functions (errorUtils.ts, insightUtils.ts)
```

---

## 4. Architecture & Coding Standards (`agents/skills.md`)

All contributions must follow `agents/skills.md`:
1. **Strict TypeScript**: No `any` for application data; use `interface` for object shapes/props and `type` for unions/aliases; explicitly type state (`useState<CareerJobItem[]>([])`) and async return types (`Promise<CareerJobItem[]>`).
2. **One-Way Dependency Flow**:
   `app/` → `components/` → `hooks/` → `services/` → `types/` & `utils/`
   - Never call `fetch()` or `axios` directly inside components or hooks—always route through `src/services/*.service.ts` using `apiClient`.
3. **External `.module.scss` Only**:
   - Zero inline `style={{}}` in JSX and zero `<style>` tags.
   - Always reuse tokens (`$color-*`, `$bp-*`, `$radius-*`, `$ease-executive`) from `src/styles/_variables.scss` and mixins (`@include container`, `@include hero-bleed-container`, `@include respond-min`) from `src/styles/_mixins.scss`.
4. **One `<h1>` Per Page**: Every page renders exactly one `<h1>` in its primary hero/header component; all secondary headings use `<h2>`–`<h5>`.
5. **Next.js `<Link>`**: Use `next/link` for internal navigation and `ROUTES` / `API_ROUTES` from `src/lib/routes.ts` rather than hardcoded URL strings.
6. **Responsive Breakpoints**: Design mobile-first across Mobile S (`320px`), M (`375px`), L (`425px`), Tablet (`768px` / `$bp-md`), Laptop (`1024px` / `$bp-lg`), and Desktop (`1280px+` / `$bp-xl`). Avoid overlapping `respond-max($bp-md)` with `respond-min($bp-md)` at exact `768px`.

---

## 5. API & CMS Data Flow

- **Sanity Insights (`src/services/insights.service.ts`)**:
  - Fetches `caseStudy`, `blog`, `whitePaper`, and `newsletter` documents via `getSanityClient()`.
  - `getProofInsightsForService(serviceSlug)` queries posts tagged with `$serviceSlug in services` (including `mainImage` thumbnails) and feeds `ServiceProofSection`.
- **Contact Form (`src/services/contact.service.ts`)**:
  - `submitContactInquiry(payload)` posts to `API_ROUTES.CONTACT` (`/api/contact`).
- **Careers & Applications (`src/services/careers.service.ts`)**:
  - `getCareerJobs()` fetches open positions from `API_ROUTES.JOBS` (`/api/jobs`).
  - `submitCareerApplication(payload)` submits `FormData` (with resume file) to `API_ROUTES.CAREERS_APPLY` (`/api/careers/apply`) for both `ApplicationModal` and the `CareersClient` internship form.

---

## 6. How to Add New Features

### Adding a New Service Page
1. Add the service slug to `ServiceSlug` in `src/types/enums.ts`.
2. Add the service content entry to `SERVICES_DATA` in `src/data/servicesData.ts` (if it should hide the pillar footer arrow like ERP and Cloud & Managed Services, add its slug to `SERVICES_WITHOUT_PILLAR_FOOTER` in `ServiceDetailClient.tsx`).
3. Add its navigation entry to `SERVICES_MEGA_MENU` in `src/data/siteData.ts` and map its icon in `Navbar.tsx`.

### Adding a New Industry Page
1. Add the industry content entry to `INDUSTRIES_DATA` in `src/data/industriesData.ts`.
2. Add its navigation entry to `INDUSTRIES_MEGA_MENU` in `src/data/siteData.ts` and map its icon in `Navbar.tsx` (`renderIndustryIcon`).

### Adding a New API Integration
1. Define request/response interfaces in `src/types/<domain>.ts`.
2. Add the endpoint constant to `API_ROUTES` in `src/lib/routes.ts`.
3. Implement typed async functions in `src/services/<domain>.service.ts` using `apiClient`.
4. Consume the service function from the feature component or custom hook with `getErrorMessage` from `src/utils/errorUtils.ts`.
