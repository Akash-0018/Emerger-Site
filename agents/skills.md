---
name: frontend-nextjs-standards
description: >
  Coding standards and architecture rules for the Next.js/TypeScript/SCSS frontend project.
  Covers strict TypeScript typing rules (interface vs type, nullability, generics, no `any`),
  folder and routing conventions (no auth/login/signup routes, thin pages, domain components,
  service layer), strict external SCSS Module styling (zero inline `style={{}}` or internal
  `<style>` tags), server/client security boundaries, heading hierarchy (one `<h1>` per page),
  Next.js `<Link>` usage, and self-documenting naming. Apply automatically whenever writing,
  reviewing, or refactoring any `.ts`, `.tsx`, or `.scss` file—even if not explicitly asked.
---

# Frontend Next.js Standards

Coding conventions for this Next.js App Router, TypeScript, and SCSS project. Apply these rules automatically to every file created, edited, or reviewed.

## Why This Exists

Across multiple sessions and contributors, small inconsistencies—like a `type` used where an `interface` belongs, inline `style={{}}` creeping into JSX, or a component placed in `app/` instead of `components/`—compound quickly. These standards keep every route, file, style, and function predictable and self-documenting.

---

## 1. TypeScript Typing Rules

Full examples are in **Appendix A**. Key rules:

- **Never use `any` for application data.** Reserve `any` only for asset imports where TypeScript cannot infer the type, and add a comment explaining why.
- **`interface` vs `type`**: Use `interface` for component props, object shapes, and API request/response models; use `type` for unions, primitive aliases, and intersections.
- **Explicit state typing**: Type every array/object state explicitly (`useState<Product[]>([])`, never `useState([])`).
- **Explicit async return types**: Always annotate return types on async service/helper functions (`Promise<ProductResponse>`).
- **Consistent nullability**: Use `T | null` for values that can be explicitly cleared/absent; use `T | undefined` (or `?`) only for optional properties/arguments. Never mix `null` and `undefined` for the same concept.
- **Type narrowing over casting**: Narrow with `typeof`, `Array.isArray()`, or type guards—never use `as` casting to bypass runtime checks.
- **Canonical enums (`src/types/enums.ts`)**: Never hardcode status strings, tab keys, or dropdown labels inside components or services. Define them once in `src/types/enums.ts` and import everywhere.
- **Exporting types**: Shared types live in `src/types/`; single-use component prop interfaces stay co-located in the component file.

---

## 2. Project Structure & File Placement

Full route and folder reference is in **Appendix B**. Quick rules:

- **No signup/signin pages**: This website has no authentication UI—do **not** create `/login`, `/signup`, `/forgot-password`, `(auth)/` route groups, or auth context/cookie guards.
- **New route vs component**: Add a folder + `page.tsx` under `src/app/` **only** if it needs its own URL. Reusable UI blocks belong in `src/components/`.
- **Thin pages**: `src/app/**/page.tsx` only reads route params/searchParams and renders the main feature component from `src/components/<feature>/`.
- **Layout components**: Site-wide shell components (`Header`, `Sidebar`, `Footer`) live in `src/components/layout/`.
- **Shared primitives**: Components reused across **2 or more** unrelated features (`AppButton`, `AppModal`, `AppTable`, `Toast`) belong in `src/components/common/`.
- **Feature components**: Feature-specific UI lives in `src/components/<feature>/` (matching its route name).
- **API calls (`src/services/`)**: All HTTP requests go through `src/services/apiClient.ts` and domain service files (`<feature>.service.ts`). Never call `axios` or `fetch` inside components or hooks.
- **Don't create empty placeholder files**: Only create a file or folder when you have real code to put in it.

---

## 3. Styling — Strict External `.module.scss` Only

All styling must live in dedicated SCSS files. **Zero inline styles and zero internal styles.**

- **No inline styles**: Never write `style={{ ... }}` in `.tsx` files.
- **No internal `<style>` tags**: Never use `<style>` or `<style jsx>` inside components or pages.
- **Co-located SCSS Modules**: Every page or component that needs styling gets its own `<name>.module.scss` in the same folder, imported as:
  ```tsx
  import styles from './ProductCard.module.scss';
  ```
- **Dynamic styling**: Use conditional `className` expressions with modifier classes in `.module.scss` (e.g., ``className={`${styles.card} ${isActive ? styles.cardActive : ''}`}``), never inline style objects.
- **Shared design tokens (`src/styles/`)**: Colors, font sizes, spacing, breakpoints, and mixins belong in `src/styles/_variables.scss` and `src/styles/_mixins.scss` (imported via `@use`), and global resets belong in `src/styles/globals.scss` (imported once in `src/app/layout.tsx`). Never hardcode repeated hex colors or breakpoints across component files.
- **Module isolation**: Never reach into another component's `.module.scss` to override its classes from outside.
- **TypeScript declaration**: Keep `src/types/scss.d.ts` so `*.module.scss` imports compile cleanly under `strict: true`.

---

## 4. Server/Client Security Boundary

- **Never put secrets in client code**: Any file with `'use client'` runs in the browser. Never place API keys, tokens, or third-party credentials in client components or `NEXT_PUBLIC_` env vars.
- **`NEXT_PUBLIC_` means public**: Only use `NEXT_PUBLIC_` for non-sensitive public configuration (e.g., app name, public URLs). Keep `BACKEND_API_URL` and secrets server-side.
- **Use the backend proxy**: Route client API calls through `/api/backend/:path*` (configured via `next.config.mjs` `rewrites`) or server-side endpoints rather than calling third-party APIs directly from the browser.

---

## 5. Heading Structure — One `<h1>` Per Page

Every rendered page must have **exactly one `<h1>`**, evaluated across the entire page tree—not per component or per section.

- Before adding an `<h1>` to a component, check every other component rendered on that page to ensure no other `<h1>` exists.
- All other section/card headings on the page must use `<h2>`, `<h3>`, etc., regardless of visual size—use `.module.scss` for visual hierarchy, not `<h1>`.
- If a component is reused in different contexts, pass a `headingLevel` prop or keep the single `<h1>` in the page's primary hero/header component.

---

## 6. Navigation Links — Next.js `<Link>` Instead of `<a>`

- Use `import Link from 'next/link'` for all internal navigation and action links instead of raw `<a>` tags, ensuring client-side prefetching and consistent hydration.
- For external URLs, use `<Link href="https://..." target="_blank" rel="noopener noreferrer">`.

---

## 7. Images & Static Assets

- **Served by URL**: Static files served at `/` (`favicon.ico`, `robots.txt`, public images) go in `public/` and are referenced as `/images/...` with meaningful `alt` text.
- **Imported in code**: SVG icons/illustrations imported as components go in `src/assets/svgs/`.
- Always optimize image sizes before adding them and include explicit `width`/`height` or aspect-ratio styling in `.module.scss` to prevent layout shift.

---

## 8. Self-Documenting Naming Conventions

Every route, filename, and function must clearly state its purpose:

- **Routes (`src/app/`)**: `kebab-case` folders (`product-catalog/page.tsx`, `[id]/page.tsx`).
- **Components (`src/components/`)**: `PascalCase` with role suffix (`ProductTable.tsx`, `FilterSidebar.tsx`, `DetailModal.tsx`).
- **Styles**: Matching `<name>.module.scss` with `camelCase` class names (`.headerBar`, `.cardGrid`).
- **Services (`src/services/`)**: `<domain>.service.ts` with `verb + Noun` functions (`getProducts`, `getProductById`, `createOrder`, `updateOrder`).
- **Hooks (`src/hooks/`)**: `use<Purpose>.ts` (`useDebounce.ts`, `useProductFilter.ts`).
- **Utils (`src/utils/`)**: `<topic>Utils.ts` (`errorUtils.ts`, `formatUtils.ts`) containing pure functions only.

---

## 9. Verification Before Finishing Any Change

1. Confirm zero `any`, zero `style={{}}`, zero `<style>` tags, and one `<h1>` per page.
2. Confirm imports flow one way only:
   `app/` -> `components/` -> `hooks/` & `context/` -> `services/` -> `types/` & `utils/`
3. Run the quality gate:
   ```bash
   npm run check:errors   # tsc --noEmit && eslint src --quiet
   npm run build          # verify production build succeeds cleanly
   ```

---

# Appendix A — TypeScript Types & Type Safety Reference

## 1. `interface` vs `type`

| Use Case | Keyword |
|---|---|
| Component props | `interface` |
| Object shapes / API models | `interface` |
| Union types, primitive aliases | `type` |
| Intersections (`A & B`) | `type` |

```ts
// ✅ Correct
export interface ProductItem {
  id: number;
  name: string;
  price: number;
  description?: string;
}

export type SortOrder = 'asc' | 'desc';

// ❌ Incorrect
type ProductItem = { id: number; name: string };
```

## 2. Nullability & Explicit State

```ts
// ✅ Correct
const [products, setProducts] = useState<ProductItem[]>([]);
const [selectedId, setSelectedId] = useState<number | null>(null);

// ❌ Incorrect
const [products, setProducts] = useState([]);
```

## 3. Generics, Return Types & Narrowing

```ts
// ✅ Generic service helper with explicit return type
export async function fetchList<T>(endpoint: string): Promise<T[]> {
  const res = await apiClient.get<T[]>(endpoint);
  return Array.isArray(res.data) ? res.data : [];
}

// ✅ Narrowing errors without `any`
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'An unexpected error occurred.';
}
```

## 4. Anti-Patterns to Reject

| Anti-Pattern | Alternative |
|---|---|
| `error: any` in `catch` | `error: unknown` + type narrowing |
| `value as SomeType` | `typeof`, `Array.isArray()`, or type guard |
| `useState([])` | `useState<MyType[]>([])` |
| Inline `{}` type | Named `interface` |
| Hardcoded `'completed'` string | `StatusEnum.COMPLETED` from `src/types/enums.ts` |

---

# Appendix B — Project Structure & Folder Reference

```text
frontend/
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── next.config.mjs                 # output: 'standalone', /api/backend/:path* rewrite
├── tsconfig.json                   # strict: true, @/* -> ./src/*
├── package.json                    # check:errors, check:fix, build
├── public/                         # favicon.ico, robots.txt, static images
└── src/
    ├── styles/
    │   ├── _variables.scss         # Colors, spacing, typography, breakpoints
    │   ├── _mixins.scss            # Shared SCSS mixins
    │   └── globals.scss            # Global base styles (imported in app/layout.tsx)
    ├── app/
    │   ├── layout.tsx              # Root HTML, metadata, globals.scss
    │   ├── AppLayout.tsx           # Header + Nav + Main + Footer shell
    │   ├── layout.module.scss      # Styles for AppLayout
    │   ├── page.tsx                # Home ("/")
    │   ├── home.module.scss        # Styles for Home
    │   ├── <feature>/
    │   │   ├── page.tsx            # Thin route entrypoint ("/<feature>")
    │   │   └── <feature>.module.scss
    │   └── api/
    │       └── health/route.ts     # Health check ("GET /api/health")
    ├── components/
    │   ├── layout/                 # Header.tsx, Sidebar.tsx, Footer.tsx (+ *.module.scss)
    │   ├── common/                 # Shared UI reused across 2+ features (+ *.module.scss)
    │   └── <feature>/              # Feature UI components (+ *.module.scss)
    ├── services/
    │   ├── apiClient.ts            # Single Axios instance & interceptors
    │   └── <feature>.service.ts    # Typed API calls per backend domain
    ├── types/
    │   ├── enums.ts                # Canonical enums + label maps
    │   ├── scss.d.ts               # *.module.scss declarations
    │   └── <feature>.ts            # Domain interfaces
    ├── hooks/                      # Reusable stateful hooks (use*.ts)
    ├── context/                    # Optional global UI context (theme/layout)
    ├── lib/                        # routes.ts, constants.ts
    ├── utils/                      # Pure helpers (errorUtils.ts, formatUtils.ts)
    └── assets/                     # Imported SVGs & asset files
```

### Routing Rules
- Every folder under `src/app/` with a `page.tsx` becomes a URL segment (`src/app/products/page.tsx` -> `/products`).
- Dynamic routes use brackets (`src/app/products/[id]/page.tsx` -> `/products/42`); never create separate folders per item.
- `src/app/api/health/route.ts` provides a clean readiness endpoint for containers/load balancers.
- Keep `src/app/` free of business logic and reusable components—route files only compose components from `src/components/`.
