# Dr. Soheil Tavahen (`drsoheiltavahen.ir`) Constitution

## 1. Project Identity & Mission

**Dr. Soheil Tavahen (`drsoheiltavahen.ir`)** is the official luxury personal brand and dental clinic web platform for **Dr. Soheil Tavahen** in **Abadan, Iran**.

### Primary Product Goals
1. **Luxury Clinical Brand Positioning:** Present a minimal, refined, high-trust aesthetic dental and full-mouth reconstruction brand tailored for both mobile and desktop visitors.
2. **Treatment Education & Authority:** Showcase general, specialty, aesthetic, and full-mouth reconstruction treatments with rich modular article pages (text, FAQs, media galleries, glass highlight cards).
3. **Social Proof & Patient Stories:** Display consented before/after smile cases (`GalleryCases`) and vertical Instagram-Reel-style patient video testimonials (`PatientTestimonials`) linked to full treatment stories.
4. **Frictionless Patient Conversion:** Enable no-login online appointment booking, treatment consultation requests, full-mouth reconstruction reviews, and clinic contact inquiries with admin-controlled slot management.
5. **Full Admin Autonomy:** Empower non-technical clinic administrators to manage all content, media, SEO metadata, navigation, theme presets (light/dark), and per-section color palettes directly from Payload CMS without developer intervention.
6. **Organic Search Leadership:** Achieve top local SEO rankings in Abadan and Khuzestan for aesthetic dentistry, implants, laminates, and full-mouth reconstruction.

---

## 2. Core Principles

### I. Dual-App Decoupled Architecture (NON-NEGOTIABLE)
The platform consists of two independent Next.js 16 applications within a single workspace (`H:\Work\Website\DrTavahen.ir`):
- **`apps/cms`** (Port `3011`, `cms.drsoheiltavahen.ir`): Payload CMS 3.x + MongoDB (`mongooseAdapter`) + Sharp + `fluent-ffmpeg`. Serves the Admin Panel, REST/GraphQL APIs, and local media files (`/api/media/file/**`).
- **`apps/web`** (Port `3010`, `drsoheiltavahen.ir`): Public-facing Next.js 16 App Router storefront consuming `apps/cms` exclusively via HTTP (`src/lib/cms.ts`).
- Both apps MUST remain independently buildable, restartable under PM2 (`drsoheiltavahen-cms`, `drsoheiltavahen-web`), and isolated from other services on the Ubuntu VPS (dedicated ports, dedicated MongoDB database `drsoheiltavahen`, dedicated Nginx blocks, dedicated `.env` files).

### II. CMS-First Content & Visual Control
- All clinic copy, contact details, navigation links, hero artwork, treatment pages, FAQs, and theme colors MUST be driven by Payload CMS Globals and Collections—never hardcoded as immutable business data.
- Global theming MUST flow through CSS custom properties injected on `<body>` via `getThemeStyle(themeSettings)` (`--color-primary`, `--color-background`, `--color-surface`, `--color-text`, `--color-muted`, `--color-accent`, `--font-body`, `--font-display`, `--font-accent`).
- Per-section visual overrides (`visual` groups with `ColorPickerField`) MUST gracefully fall back to theme defaults so partially configured CMS records never break contrast or layout.

### III. Persian-First RTL & Zero External CDN Dependency (NON-NEGOTIABLE)
- The entire public interface MUST be Persian (`lang="fa-IR" dir="rtl"`), right-aligned, and culturally appropriate for Iranian patients.
- All fonts (`IRANSansX`, `YekanBakh`, `Vazirmatn`, `BTitr`, `Morabba`), icons, logos, and static assets MUST be hosted locally inside `apps/web/public/` or served from `apps/cms` media storage.
- External CDNs (Google Fonts, unpkg, jsDelivr, external icon CDNs) are STRICTLY PROHIBITED to guarantee fast, reliable loading inside Iran under network restrictions.
- Phone numbers, URLs, and numeric codes MUST explicitly use `dir="ltr"` where appropriate for readability.

### IV. Gregorian Storage, Jalali Display (NON-NEGOTIABLE)
- All timestamps and booking slot datetimes MUST be stored in MongoDB as standard Gregorian ISO `Date` objects using `TZ=Asia/Tehran`.
- Raw Jalali date strings MUST NEVER be used for scheduling, sorting, filtering, or conflict detection logic.
- Jalali conversion is strictly a presentation-layer concern:
  - CMS: `dayjs` + `jalaliday` (`apps/cms/src/lib/jalali.ts`) generating read-only `jalaliDisplay` for admin convenience.
  - Web: `Intl.DateTimeFormat('fa-IR-u-ca-persian', ...)` for patient-facing date/time labels.

### V. Server-Side Authority for Booking, Forms & Anti-Spam
- Client-side validation is for UX only; every submission endpoint (`apps/web/src/app/api/*`) and Payload hook MUST enforce authoritative server-side validation:
  - Normalize Persian (`۰-۹`) and Arabic (`٠-٩`) numerals before validating Iranian mobile/phone numbers.
  - Reject honeypot submissions (`website` field).
  - Re-verify `AppointmentSlot` availability (`status === 'available'`), capacity (`reservedCount < capacity`), and service compatibility on the server before creating an `AppointmentRequest`.
  - Synchronize `AppointmentSlot` status atomically via Payload hooks (`validateAppointmentSlot`, `syncAppointmentSlotStatus`): `new`/`pending` → slot `pending`; `approved` → slot `reserved` (`reservedCount: 1`); `rejected`/`cancelled` → slot `available` (`reservedCount: 0`).
- Forms MUST remain architected for pluggable spam protection (`CAPTCHA_PROVIDER`: `none` | `arcaptcha` | `custom`) and rate limiting.

### VI. SEO-First & Structured Data Integrity
- Every public route MUST export `generateMetadata` or `metadata` using `buildMetadata()` (`apps/web/src/lib/seo.ts`) with canonical URLs, `fa_IR` Open Graph tags, Twitter cards, and proper `robots` directives.
- When hero headline typography is baked into artwork, the page MUST retain a semantic, accessible `<h1 className="sr-only">` controlled by CMS (`homepage.hero.hiddenH1`).
- Structured data (JSON-LD) MUST be maintained and accurate across routes: `WebsiteJsonLd`, `DoctorJsonLd`, `BreadcrumbJsonLd`, `ServiceJsonLd`, `TreatmentJsonLd`, `FAQPageJsonLd`, and `TreatmentFAQJsonLd`.
- `sitemap.ts` and `robots.ts` MUST stay synchronized with all published routes and block `/api/` and `/admin/` from indexing.

### VII. Luxury Craft, Motion Discipline & Media Resilience
- Design MUST be mobile-first, responsive across mobile/tablet/laptop/desktop/large desktop (`max-width: 1920px`), with zero unintended horizontal overflow.
- Animations (Framer Motion, Lenis smooth scroll, scroll reveals, 3D tilt cards, custom cursor) MUST respect `@media (prefers-reduced-motion: reduce)`, disable hover-only effects on coarse pointer/touch devices, and never block First Contentful Paint or SEO indexing.
- Vertical patient video previews MUST route through the Next.js server-side rewrite (`/assets/previews/:filename.txt` → `${CMS_URL}/api/media/file/:filename.mp4`) to prevent browser download managers (e.g., IDM) from hijacking playback.

### VIII. Schema-Frontend Type Parity & DRY Components
- Payload CMS schemas (`apps/cms/src/collections/*`, `apps/cms/src/globals/*`) and generated `payload-types.ts` are the single source of truth for data contracts.
- `apps/web/src/types/cms.ts` MUST stay strictly aligned with CMS schemas—no stale enums, phantom fields, or `as unknown as any[]` workarounds.
- Shared UI patterns (e.g., modular `articleBlocks` rendering for `textSection`, `mediaSection`, `glassCardsSection`) MUST live in a single reusable component rather than being duplicated across routes.

### IX. Patient Privacy, Access Control & Secret Hygiene
- Before/after clinical gallery sliders MUST only render when `patientConsent === true` on the `GalleryCase` document; otherwise, only the approved `mainImage` may be displayed.
- PII collections (`appointment-requests`, `users`, and any future `contact-messages` / `financing-requests`) MUST restrict `read`, `update`, and `delete` to authenticated admins (`adminOnly`), allowing public `create` only where required by public forms.
- Secrets (`PAYLOAD_SECRET`, `DATABASE_URI`, admin passwords) and environment-specific URLs or Windows paths MUST NEVER be hardcoded in source code—all configuration lives in `.env` files.

---

## 3. System Architecture & Current Inventory

### Technology Stack
| Layer | Technology | Version / Notes |
| --- | --- | --- |
| Framework | Next.js (App Router) | `16.2.6` (both `apps/cms` & `apps/web`) — **Follow `apps/web/AGENTS.md`: verify Next.js 16 conventions before coding** |
| UI Runtime | React & React DOM | `19.2.x` |
| Language | TypeScript | Strict mode (`5.7+`) |
| CMS | Payload CMS | `3.84.1` (`@payloadcms/next`, `@payloadcms/ui`, `@payloadcms/richtext-lexical`) |
| Database | MongoDB | `@payloadcms/db-mongodb` (`mongodb://127.0.0.1:27017/drsoheiltavahen`) |
| Styling | Tailwind CSS | v4 (`@tailwindcss/postcss`) + CSS Custom Properties |
| Motion & UX | Framer Motion, Lenis, Lucide React, `hls.js` | GPU-accelerated transitions, smooth scroll |
| Media | `sharp`, `fluent-ffmpeg` | Local upload dir `apps/cms/media/`, `100mb` Server Action body limit |
| Testing | Vitest, Playwright, Testing Library | Configured in `apps/cms` (`test:int`, `test:e2e`) |
| Hosting | Ubuntu 22.04 VPS, Nginx, PM2, Certbot | `drsoheiltavahen.ir` (`:3010`) + `cms.drsoheiltavahen.ir` (`:3011`) |

### CMS Data Model (`apps/cms/src/payload.config.ts`)
- **Collections (11):** `users`, `media`, `pages`, `articles`, `services`, `gallery-cases`, `patient-testimonials`, `appointment-slots`, `appointment-requests`, `faqs`, `social-links`.
- **Globals (8):** `site-settings`, `theme-settings`, `header-settings`, `footer-settings`, `homepage`, `seo-settings`, `appointment-page`, `contact-page`.

### Frontend Routes (`apps/web/src/app/`)
- **Pages:** `/`, `/about-doctor`, `/services`, `/services/[slug]`, `/articles/[slug]`, `/aesthetic-treatments`, `/specialty-treatments`, `/general-treatments`, `/gallery`, `/appointment`, `/contact`, `/faqs`.
- **API Routes:** `POST /api/appointment`, `POST /api/contact`.
- **SEO & System Routes:** `/sitemap.xml`, `/robots.txt`, `loading.tsx`, `not-found.tsx`, `error.tsx`.

---

## 4. Known Baseline Gaps & Stabilization Roadmap

The following verified gaps in the current codebase MUST be tracked and resolved through Spec Kit specs:

1. **Missing `contact-messages` CMS Collection:** `apps/web/src/app/api/contact/route.ts` posts to `/api/contact-messages`, which is not yet registered in `apps/cms/src/payload.config.ts`.
2. **Domain Configuration Mismatch:** `apps/web/next.config.ts` currently whitelists `cms.drtavahen.ir` in `images.remotePatterns` instead of `cms.drsoheiltavahen.ir` (and `SEO` defaults still reference `drtavahen.ir` in places).
3. **Frontend Type Drift (`apps/web/src/types/cms.ts`):** `ServiceGroup`, `Service`, `Homepage`, and `PatientTestimonial` types lag behind the refactored CMS collections (`serviceGroup: 'standard' | 'full-mouth-reconstruction'`, `isAesthetic`, `linkedArticle`, `video`/`coverImage`, `mainServicesSection`/`aestheticServicesSection`), forcing `as unknown as` casts in `page.tsx`.
4. **Duplicated Article Block Renderer:** `apps/web/src/app/services/[slug]/page.tsx` and `apps/web/src/app/articles/[slug]/page.tsx` duplicate ~250 lines of `articleBlocks` rendering logic; extract into a shared component.
5. **Broken Fallback Route in Testimonials:** `TestimonialsPreview.tsx` falls back to `/user-experience/${item.slug}` when `storyUrl` is absent, though no `/user-experience/[slug]` route exists.
6. **Version Control & Backups:** Initialize a clean `.git` repository at the workspace root with proper `.gitignore` (excluding `node_modules`, `.next`, `.env*`, `Backup/`, `WEBSITE/`, `apps/cms/media/`, and `.agents/` secrets).
7. **Planned Product Features (from `docs/project-plan.md.txt`):** Installment/financing consultation flow (`/financing` + `FinancingRequests` collection), pluggable Iranian CAPTCHA (ArCaptcha/custom) + API rate limiting, and automated tests covering booking slot concurrency.

---

## 5. Development Workflow, Quality Gates & Deployment

### Spec-Driven Development Workflow
Every new feature, refactor, or bugfix of non-trivial scope MUST follow the GitHub Spec Kit lifecycle:
1. `/speckit-specify` — Define user-facing requirements and acceptance criteria.
2. `/speckit-plan` — Design technical changes across `apps/cms` and `apps/web` compliant with this Constitution.
3. `/speckit-tasks` — Break the plan into verifiable, ordered tasks.
4. `/speckit-implement` — Execute tasks cleanly with type-checking, linting, and verification.

### Mandatory Quality Gates Before Deployment
1. **CMS Contract Generation:** Whenever any collection or global changes in `apps/cms`, run:
   - `npm run generate:types`
   - `npm run generate:importmap` (when custom admin components change)
   - Sync any updated shapes into `apps/web/src/types/cms.ts`.
2. **Build & Lint Verification:**
   - `apps/cms`: `npm run lint` and `npm run build` (uses `--max-old-space-size=8000`).
   - `apps/web`: `npm run lint` and `npm run build` (zero TypeScript or ESLint errors).
3. **Production VPS Deployment Sequence:**
   ```bash
   cd /var/www/drsoheiltavahen/apps/cms && npm run generate:types && npm run generate:importmap && npm run build
   cd /var/www/drsoheiltavahen/apps/web && rm -rf .next && npm run build
   cd /var/www/drsoheiltavahen && pm2 restart drsoheiltavahen-cms drsoheiltavahen-web
   ```
4. **Post-Deploy Smoke Check:** Verify `HTTP 200` on `https://drsoheiltavahen.ir`, `https://cms.drsoheiltavahen.ir/admin`, one dynamic service/article page, media loading, and the appointment form.

---

## 6. Governance

- This Constitution supersedes ad-hoc conventions and legacy notes in `docs/project-plan.md.txt` whenever they conflict.
- All specs, implementation plans, code reviews, and AI agent sessions MUST verify compliance with Principles I–IX.
- Any exception to a NON-NEGOTIABLE principle requires explicit written justification and user approval in the corresponding spec/plan.
- Amendments MUST increment the version number (`MAJOR` for breaking architectural/principle changes, `MINOR` for new principles or major sections, `PATCH` for clarifications) and update the `Last Amended` date.

**Version**: 1.0.0 | **Ratified**: 2027-01-01 | **Last Amended**: 2027-01-01
